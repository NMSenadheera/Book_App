import { Feather } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import {
  Alert,
  Image,
  Linking,
  StyleSheet,
  Text,
  TextInput,
  View,
  type AlertButton,
} from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { ActionButton } from '../../../components/ActionButton';
import { useTheme } from '../../../theme/ThemeProvider';
import {
  MAX_NOTE_LENGTH,
  removeNote,
  removePhoto,
  setNote,
  setPhotoUri,
} from '../favouritesSlice';
import {
  copyPhotoToDocuments,
  deleteStoredPhoto,
} from '../photoStorage';

interface FavouriteNotesPhotosProps {
  workId: string;
}

type PhotoSource = 'camera' | 'gallery';

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : 'Please try again.';
}

export function FavouriteNotesPhotos({
  workId,
}: FavouriteNotesPhotosProps) {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const savedNote = useAppSelector(
    (state) => state.favourites.notes?.[workId] ?? '',
  );
  const photoUri = useAppSelector(
    (state) => state.favourites.photoUris?.[workId],
  );
  const [draftNote, setDraftNote] = useState(savedNote);
  const [isEditingNote, setIsEditingNote] = useState(!savedNote);
  const [isPhotoBusy, setIsPhotoBusy] = useState(false);
  const styles = StyleSheet.create({
    section: {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderRadius: theme.radii.md,
      borderWidth: 1,
      gap: theme.spacing.md,
      padding: theme.spacing.md,
    },
    sectionTitle: {
      color: theme.colors.text,
      fontSize: theme.typography.subtitle,
      fontWeight: '700',
    },
    note: {
      color: theme.colors.text,
      fontSize: theme.typography.body,
      lineHeight: theme.typography.body * 1.5,
    },
    input: {
      backgroundColor: theme.colors.background,
      borderColor: theme.colors.border,
      borderRadius: theme.radii.sm,
      borderWidth: 1,
      color: theme.colors.text,
      fontSize: theme.typography.body,
      minHeight: 96,
      padding: theme.spacing.md,
      textAlignVertical: 'top',
    },
    counter: {
      alignSelf: 'flex-end',
      color: theme.colors.secondaryText,
      fontSize: theme.typography.caption,
    },
    actions: {
      gap: theme.spacing.sm,
    },
    actionRow: {
      flexDirection: 'row',
      gap: theme.spacing.sm,
    },
    photo: {
      alignSelf: 'flex-start',
      borderRadius: theme.radii.md,
      height: 220,
      width: 180,
    },
  });

  const saveNote = () => {
    dispatch(setNote({ workId, note: draftNote }));
    setIsEditingNote(false);
  };

  const cancelEdit = () => {
    setDraftNote(savedNote);
    setIsEditingNote(false);
  };

  const clearNote = () => {
    dispatch(removeNote(workId));
    setDraftNote('');
    setIsEditingNote(true);
  };

  const openSettings = () => {
    void Linking.openSettings().catch((error: unknown) => {
      Alert.alert(
        'Could not open settings',
        `Please open your device settings to allow photo access. ${errorText(error)}`,
      );
    });
  };

  const showPermissionMessage = (
    source: PhotoSource,
    canAskAgain: boolean,
  ) => {
    const permissionName = source === 'camera' ? 'camera' : 'photo library';
    const buttons: AlertButton[] = [{ text: 'Not now', style: 'cancel' }];

    if (canAskAgain) {
      buttons.push({
        text: 'Try again',
        onPress: () => void selectPhoto(source),
      });
    }

    buttons.push({ text: 'Open settings', onPress: openSettings });
    Alert.alert(
      `${permissionName === 'camera' ? 'Camera' : 'Photo'} access needed`,
      `ReadList needs access to your ${permissionName} to attach a photo. You can try again or enable access in Settings.`,
      buttons,
    );
  };

  const storePhoto = async (sourceUri: string) => {
    const nextPhotoUri = await copyPhotoToDocuments(sourceUri, workId);

    if (photoUri) {
      try {
        await deleteStoredPhoto(photoUri);
      } catch (error) {
        try {
          await deleteStoredPhoto(nextPhotoUri);
        } catch (cleanupError) {
          throw new Error(
            `Could not replace the old photo. ${errorText(error)} The new copy also could not be cleaned up: ${errorText(cleanupError)}`,
          );
        }
        throw error;
      }
    }

    dispatch(setPhotoUri({ workId, photoUri: nextPhotoUri }));
  };

  async function selectPhoto(source: PhotoSource): Promise<void> {
    setIsPhotoBusy(true);

    try {
      const permission =
        source === 'camera'
          ? await ImagePicker.requestCameraPermissionsAsync()
          : await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        showPermissionMessage(source, permission.canAskAgain);
        return;
      }

      const result =
        source === 'camera'
          ? await ImagePicker.launchCameraAsync({
              mediaTypes: ['images'],
              quality: 0.85,
            })
          : await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ['images'],
              quality: 0.85,
            });

      if (!result.canceled && result.assets[0]) {
        await storePhoto(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Could not attach photo', errorText(error));
    } finally {
      setIsPhotoBusy(false);
    }
  }

  async function removeAttachedPhoto(): Promise<void> {
    if (!photoUri) {
      return;
    }

    setIsPhotoBusy(true);
    try {
      await deleteStoredPhoto(photoUri);
      dispatch(removePhoto(workId));
    } catch (error) {
      Alert.alert('Could not remove photo', errorText(error));
    } finally {
      setIsPhotoBusy(false);
    }
  }

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>My Notes</Text>
      {savedNote && !isEditingNote ? (
        <>
          <Text style={styles.note}>{savedNote}</Text>
          <View style={styles.actionRow}>
            <ActionButton
              label="Edit note"
              onPress={() => {
                setDraftNote(savedNote);
                setIsEditingNote(true);
              }}
              secondary
            />
            <ActionButton
              label="Remove note"
              onPress={clearNote}
              secondary
            />
          </View>
        </>
      ) : (
        <>
          <TextInput
            accessibilityLabel="My Notes"
            maxLength={MAX_NOTE_LENGTH}
            multiline
            onChangeText={(value) =>
              setDraftNote(value.slice(0, MAX_NOTE_LENGTH))
            }
            placeholder="Write a short note about this book"
            placeholderTextColor={theme.colors.secondaryText}
            style={styles.input}
            value={draftNote}
          />
          <Text style={styles.counter}>
            {draftNote.length}/{MAX_NOTE_LENGTH}
          </Text>
          <View style={styles.actionRow}>
            <ActionButton label="Save note" onPress={saveNote} />
            {savedNote ? (
              <ActionButton
                label="Cancel"
                onPress={cancelEdit}
                secondary
              />
            ) : null}
          </View>
        </>
      )}
      {photoUri ? (
        <>
          <Image
            accessibilityLabel="Your attached photo"
            source={{ uri: photoUri }}
            style={styles.photo}
          />
          <ActionButton
            disabled={isPhotoBusy}
            label="Remove photo"
            onPress={() => void removeAttachedPhoto()}
            secondary
          >
            <Feather
              accessible={false}
              color={theme.colors.text}
              name="trash-2"
              size={18}
            />
          </ActionButton>
        </>
      ) : null}
      <View style={styles.actions}>
        <ActionButton
          disabled={isPhotoBusy}
          label={isPhotoBusy ? 'Working…' : 'Take a photo'}
          onPress={() => void selectPhoto('camera')}
          secondary
        >
          <Feather
            accessible={false}
            color={theme.colors.text}
            name="camera"
            size={18}
          />
        </ActionButton>
        <ActionButton
          disabled={isPhotoBusy}
          label={isPhotoBusy ? 'Working…' : 'Choose from gallery'}
          onPress={() => void selectPhoto('gallery')}
          secondary
        >
          <Feather
            accessible={false}
            color={theme.colors.text}
            name="image"
            size={18}
          />
        </ActionButton>
      </View>
    </View>
  );
}
