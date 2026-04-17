import { Teacher } from '../types/Teacher';
import { UserRequirements } from '../types/UserRequirements';
import { teachers } from '../data/teachers';

interface MatchScore {
  teacher: Teacher;
  score: number;
  reasons: string[];
}

export function findBestMatch(requirements: UserRequirements): MatchScore {
  const scores = teachers.map(teacher => {
    let score = 0;
    const reasons: string[] = [];

    // Subject matching (40% weight)
    const subjectMatches = requirements.preferredSubjects.filter(subject =>
      teacher.subjects.some(teacherSubject =>
        teacherSubject.toLowerCase().includes(subject.toLowerCase()) ||
        subject.toLowerCase().includes(teacherSubject.toLowerCase())
      )
    );
    if (subjectMatches.length > 0) {
      score += 40 * (subjectMatches.length / requirements.preferredSubjects.length);
      reasons.push(`Specializes in ${subjectMatches.join(', ')}`);
    }

    // Skill level matching (20% weight)
    if (teacher.skillLevels.includes(requirements.skillLevel)) {
      score += 20;
      reasons.push(`Perfect for ${requirements.skillLevel.toLowerCase()} level students`);
    }

    // Availability matching (15% weight)
    const availabilityMatches = requirements.timeAvailability.filter(time =>
      teacher.availability.includes(time)
    );
    if (availabilityMatches.length > 0) {
      score += 15 * (availabilityMatches.length / requirements.timeAvailability.length);
      reasons.push(`Available during your preferred ${availabilityMatches.join(', ').toLowerCase()} times`);
    }

    // Learning style compatibility (15% weight)
    const styleCompatibility = getStyleCompatibility(requirements.learningStyle, teacher.teachingStyle);
    score += 15 * styleCompatibility;
    if (styleCompatibility > 0.7) {
      reasons.push(`Teaching style matches your ${requirements.learningStyle.toLowerCase()} learning preference`);
    }

    // Language matching (5% weight)
    if (teacher.languages.includes(requirements.preferredLanguage)) {
      score += 5;
      reasons.push(`Fluent in ${requirements.preferredLanguage}`);
    }

    // Session duration preference (5% weight)
    if (requirements.sessionDuration === 'Short (30-45 min)' && teacher.personalityTraits.includes('Efficient')) {
      score += 5;
      reasons.push('Excellent for focused, efficient sessions');
    } else if (requirements.sessionDuration === 'Long (90+ min)' && teacher.personalityTraits.includes('Thorough')) {
      score += 5;
      reasons.push('Perfect for in-depth, comprehensive sessions');
    }

    return { teacher, score, reasons };
  });

  // Return the highest scoring teacher
  return scores.reduce((best, current) => current.score > best.score ? current : best);
}

function getStyleCompatibility(learningStyle: string, teachingStyle: string): number {
  const compatibilityMap: { [key: string]: { [key: string]: number } } = {
    'Visual': {
      'Visual & Creative': 1.0,
      'Interactive & Project-Based': 0.8,
      'Step-by-Step & Methodical': 0.7,
      'Structured & Analytical': 0.6,
      'Conversational & Immersive': 0.4,
      'Hands-on & Expressive': 0.9
    },
    'Auditory': {
      'Conversational & Immersive': 1.0,
      'Hands-on & Expressive': 0.9,
      'Interactive & Project-Based': 0.7,
      'Structured & Analytical': 0.6,
      'Visual & Creative': 0.5,
      'Step-by-Step & Methodical': 0.4
    },
    'Kinesthetic': {
      'Interactive & Project-Based': 1.0,
      'Hands-on & Expressive': 1.0,
      'Visual & Creative': 0.8,
      'Step-by-Step & Methodical': 0.6,
      'Conversational & Immersive': 0.7,
      'Structured & Analytical': 0.5
    },
    'Reading/Writing': {
      'Structured & Analytical': 1.0,
      'Step-by-Step & Methodical': 0.9,
      'Conversational & Immersive': 0.7,
      'Interactive & Project-Based': 0.6,
      'Visual & Creative': 0.5,
      'Hands-on & Expressive': 0.4
    }
  };

  return compatibilityMap[learningStyle]?.[teachingStyle] || 0.5;
}