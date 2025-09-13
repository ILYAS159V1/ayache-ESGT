export interface Course {
  id: string;
  title: string;
  description: string;
  duration: number; // in months
  price: number;
  prerequisites: string[];
  objectives: string[];
  image?: string;
  isActive: boolean;
  maxStudents: number;
  currentStudents: number;
  startDate: Date;
  endDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CourseSession {
  id: string;
  courseId: string;
  title: string;
  description: string;
  date: Date;
  startTime: string;
  endTime: string;
  teacherId: string;
  location: string;
  materials?: CourseMaterial[];
}

export interface CourseMaterial {
  id: string;
  courseId: string;
  sessionId?: string;
  title: string;
  description?: string;
  type: 'pdf' | 'document' | 'video' | 'link';
  url: string;
  uploadedBy: string;
  uploadedAt: Date;
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  description: string;
  dueDate: Date;
  maxPoints: number;
  attachments?: string[];
  createdBy: string;
  createdAt: Date;
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  content: string;
  attachments?: string[];
  submittedAt: Date;
  grade?: number;
  feedback?: string;
  gradedBy?: string;
  gradedAt?: Date;
}

export interface Grade {
  id: string;
  studentId: string;
  courseId: string;
  assignmentId?: string;
  examId?: string;
  value: number;
  maxValue: number;
  type: 'assignment' | 'exam' | 'participation';
  comment?: string;
  gradedBy: string;
  gradedAt: Date;
}