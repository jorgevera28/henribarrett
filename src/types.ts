export type AppView = 
  | 'work' 
  | 'home' 
  | 'about' 
  | 'services' 
  | 'quicklys' 
  | 'work-with-us' 
  | 'case-study-umana' 
  | 'case-study-rappi' 
  | 'case-study-barrett-sessions' 
  | 'case-study-petco' 
  | 'case-study-yummy' 
  | 'case-study-heineken-fest' 
  | 'case-study-teclab' 
  | 'case-study-chicha-su-mare';

export interface ContinuityTransitionData {
  heroImage: string;
  fromRect?: {
    top: number;
    left: number;
    width: number;
    height: number;
  };
}

export interface NavigateOptions {
  skipLoader?: boolean;
  continuity?: ContinuityTransitionData;
}
