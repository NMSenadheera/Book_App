import { ScrollView, StyleSheet, Text, Pressable } from 'react-native';

import { useTheme } from '../../../theme/ThemeProvider';
import { bookSubjects, type BookSubject } from '../types';

interface SubjectChipsProps {
  selectedSubject: BookSubject;
  onSelectSubject: (subject: BookSubject) => void;
}

export function SubjectChips({
  selectedSubject,
  onSelectSubject,
}: SubjectChipsProps) {
  const theme = useTheme();
  const styles = StyleSheet.create({
    list: {
      gap: theme.spacing.sm,
      paddingHorizontal: theme.spacing.lg,
    },
    chip: {
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderRadius: theme.radii.pill,
      borderWidth: 1,
      justifyContent: 'center',
      minHeight: 48,
      paddingHorizontal: theme.spacing.md,
    },
    selectedChip: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
    label: {
      color: theme.colors.text,
      fontSize: theme.typography.body,
      fontWeight: '600',
    },
    selectedLabel: {
      color: theme.colors.onPrimary,
    },
  });

  return (
    <ScrollView
      contentContainerStyle={styles.list}
      horizontal
      showsHorizontalScrollIndicator={false}
    >
      {bookSubjects.map((subject) => {
        const selected = subject.value === selectedSubject;

        return (
          <Pressable
            accessibilityLabel={`${subject.label} books`}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            key={subject.value}
            onPress={() => onSelectSubject(subject.value)}
            style={[styles.chip, selected && styles.selectedChip]}
          >
            <Text style={[styles.label, selected && styles.selectedLabel]}>
              {subject.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
