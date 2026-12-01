import React from 'react';
import {
  Atom,
  BookOpen,
  Calculator,
  Dna,
  FlaskConical,
  Languages,
  Laptop,
  MoonStar,
} from 'lucide-react';
import {SubjectName} from '../types';

export const SubjectIcon: React.FC<{
  subject: SubjectName;
  className?: string;
}> = ({subject, className = 'w-4 h-4'}) => {
  switch (subject) {
    case 'رياضيات':
      return <Calculator className={className} />;
    case 'فيزياء':
      return <Atom className={className} />;
    case 'كيمياء':
      return <FlaskConical className={className} />;
    case 'أحياء':
      return <Dna className={className} />;
    case 'عربي':
      return <BookOpen className={className} />;
    case 'إنكليزي':
      return <Languages className={className} />;
    case 'حاسوب':
      return <Laptop className={className} />;
    case 'قرآن':
      return <MoonStar className={className} />;
    default:
      return <BookOpen className={className} />;
  }
};
