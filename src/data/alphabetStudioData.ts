export interface AbcLetterItem {
  letter: string;
  word: string;
  phonetic: string;
  frequencyHz: number;
  strokesHint: string;
}

export type UrduIllustrationType =
  | 'pomegranate'
  | 'mango'
  | 'duck'
  | 'kite'
  | 'butterfly'
  | 'cap'
  | 'fruit'
  | 'jug'
  | 'moon'
  | 'sun'
  | 'house'
  | 'tree'
  | 'star'
  | 'leaf'
  | 'lamp'
  | 'fish';

export interface UrduLetterItem {
  letter: string;
  urduName: string;
  romanName: string;
  phoneticCue: string;
  wordUrdu: string;
  wordEnglish: string;
  frequencyHz: number;
  strokesHint: string;
  illustration: UrduIllustrationType;
}

export interface InkColorOption {
  id: string;
  label: string;
  hex: string;
}

export const INK_COLORS: InkColorOption[] = [
  { id: 'azure', label: 'Azure Blue', hex: '#0284C7' },
  { id: 'emerald', label: 'Emerald', hex: '#059669' },
  { id: 'amber', label: 'Marigold', hex: '#D97706' },
  { id: 'coral', label: 'Coral Red', hex: '#DC2626' },
  { id: 'indigo', label: 'Indigo', hex: '#4F46E5' },
  { id: 'graphite', label: 'Graphite', hex: '#334155' },
];

export const ABC_LETTERS: AbcLetterItem[] = [
  { letter: 'A', word: 'Apple', phonetic: 'ay', frequencyHz: 261.63, strokesHint: 'Two angled legs and a center bar' },
  { letter: 'B', word: 'Ball', phonetic: 'bee', frequencyHz: 277.18, strokesHint: 'Vertical spine with two rounded loops' },
  { letter: 'C', word: 'Cat', phonetic: 'see', frequencyHz: 293.66, strokesHint: 'Single sweeping open curve' },
  { letter: 'D', word: 'Drum', phonetic: 'dee', frequencyHz: 311.13, strokesHint: 'Vertical spine and wide right arc' },
  { letter: 'E', word: 'Eagle', phonetic: 'ee', frequencyHz: 329.63, strokesHint: 'Spine with three horizontal arms' },
  { letter: 'F', word: 'Fish', phonetic: 'ef', frequencyHz: 349.23, strokesHint: 'Spine with top and middle bars' },
  { letter: 'G', word: 'Guitar', phonetic: 'jee', frequencyHz: 369.99, strokesHint: 'Open curve with an inward shelf' },
  { letter: 'H', word: 'House', phonetic: 'aych', frequencyHz: 392.0, strokesHint: 'Two upright columns joined at center' },
  { letter: 'I', word: 'Island', phonetic: 'eye', frequencyHz: 415.3, strokesHint: 'Single balanced upright column' },
  { letter: 'J', word: 'Jacket', phonetic: 'jay', frequencyHz: 440.0, strokesHint: 'Downward stem curving left at base' },
  { letter: 'K', word: 'Kite', phonetic: 'kay', frequencyHz: 466.16, strokesHint: 'Upright spine with angled chevron' },
  { letter: 'L', word: 'Lamp', phonetic: 'el', frequencyHz: 493.88, strokesHint: 'Vertical drop into horizontal base' },
  { letter: 'M', word: 'Moon', phonetic: 'em', frequencyHz: 523.25, strokesHint: 'Twin peaks between upright legs' },
  { letter: 'N', word: 'Nest', phonetic: 'en', frequencyHz: 554.37, strokesHint: 'Two columns connected diagonally' },
  { letter: 'O', word: 'Ocean', phonetic: 'oh', frequencyHz: 587.33, strokesHint: 'Continuous closed oval ring' },
  { letter: 'P', word: 'Piano', phonetic: 'pee', frequencyHz: 622.25, strokesHint: 'Upright stem with upper loop' },
  { letter: 'Q', word: 'Quilt', phonetic: 'kyoo', frequencyHz: 659.25, strokesHint: 'Full ring with a bottom-right tail' },
  { letter: 'R', word: 'River', phonetic: 'ar', frequencyHz: 698.46, strokesHint: 'Upper loop with angled kick leg' },
  { letter: 'S', word: 'Sun', phonetic: 'es', frequencyHz: 739.99, strokesHint: 'Smooth serpentine double curve' },
  { letter: 'T', word: 'Tree', phonetic: 'tee', frequencyHz: 783.99, strokesHint: 'Top crossbar balanced on center stem' },
  { letter: 'U', word: 'Umbrella', phonetic: 'yoo', frequencyHz: 830.61, strokesHint: 'Deep curved cradle between uprights' },
  { letter: 'V', word: 'Violin', phonetic: 'vee', frequencyHz: 880.0, strokesHint: 'Two diagonal lines meeting at base' },
  { letter: 'W', word: 'Wave', phonetic: 'dub-l-yoo', frequencyHz: 932.33, strokesHint: 'Double valley zigzag path' },
  { letter: 'X', word: 'Xylophone', phonetic: 'eks', frequencyHz: 987.77, strokesHint: 'Two crossed diagonal strokes' },
  { letter: 'Y', word: 'Yacht', phonetic: 'why', frequencyHz: 1046.5, strokesHint: 'Upper fork resting on center stem' },
  { letter: 'Z', word: 'Zebra', phonetic: 'zee', frequencyHz: 1108.73, strokesHint: 'Top bar, diagonal slash, base bar' },
];

export const URDU_LETTERS: UrduLetterItem[] = [
  { letter: 'ا', urduName: 'الف', romanName: 'Alif', phoneticCue: 'A / I / U', wordUrdu: 'انار', wordEnglish: 'Pomegranate', frequencyHz: 261.63, strokesHint: 'Straight top-to-bottom vertical stroke', illustration: 'pomegranate' },
  { letter: 'آ', urduName: 'الف مد آ', romanName: 'Alif Madd Aa', phoneticCue: 'Aa', wordUrdu: 'آم', wordEnglish: 'Mango', frequencyHz: 277.18, strokesHint: 'Vertical stem topped with a wavy madd', illustration: 'mango' },
  { letter: 'ب', urduName: 'بے', romanName: 'Bay', phoneticCue: 'B', wordUrdu: 'بطخ', wordEnglish: 'Duck', frequencyHz: 293.66, strokesHint: 'Shallow boat curve with one dot below', illustration: 'duck' },
  { letter: 'پ', urduName: 'پے', romanName: 'Pay', phoneticCue: 'P', wordUrdu: 'پتنگ', wordEnglish: 'Kite', frequencyHz: 311.13, strokesHint: 'Shallow boat curve with three dots below', illustration: 'kite' },
  { letter: 'ت', urduName: 'تے', romanName: 'Tay', phoneticCue: 'T', wordUrdu: 'تتلی', wordEnglish: 'Butterfly', frequencyHz: 329.63, strokesHint: 'Shallow boat curve with two dots inside', illustration: 'butterfly' },
  { letter: 'ٹ', urduName: 'ٹے', romanName: 'Ttay', phoneticCue: 'Tt', wordUrdu: 'ٹوپی', wordEnglish: 'Cap', frequencyHz: 349.23, strokesHint: 'Boat curve with a small toyen mark above', illustration: 'cap' },
  { letter: 'ث', urduName: 'ثے', romanName: 'Say', phoneticCue: 'S', wordUrdu: 'ثمر', wordEnglish: 'Fruit', frequencyHz: 369.99, strokesHint: 'Boat curve with three dots inside', illustration: 'fruit' },
  { letter: 'ج', urduName: 'جیم', romanName: 'Jeem', phoneticCue: 'J', wordUrdu: 'جگ', wordEnglish: 'Jug', frequencyHz: 392.0, strokesHint: 'Angled head curving deep with one dot inside', illustration: 'jug' },
  { letter: 'چ', urduName: 'چے', romanName: 'Chay', phoneticCue: 'Ch', wordUrdu: 'چاند', wordEnglish: 'Moon', frequencyHz: 415.3, strokesHint: 'Deep belly curve with three dots inside', illustration: 'moon' },
  { letter: 'ح', urduName: 'حے', romanName: 'Hay', phoneticCue: 'H', wordUrdu: 'حوض', wordEnglish: 'Pool', frequencyHz: 440.0, strokesHint: 'Clean deep curve with no dots', illustration: 'sun' },
  { letter: 'خ', urduName: 'خے', romanName: 'Khay', phoneticCue: 'Kh', wordUrdu: 'خرگوش', wordEnglish: 'Rabbit', frequencyHz: 466.16, strokesHint: 'Deep curve with one dot resting above', illustration: 'house' },
  { letter: 'د', urduName: 'دال', romanName: 'Daal', phoneticCue: 'D', wordUrdu: 'درخت', wordEnglish: 'Tree', frequencyHz: 493.88, strokesHint: 'Compact crescent curve facing left', illustration: 'tree' },
  { letter: 'ڈ', urduName: 'ڈال', romanName: 'Ddaal', phoneticCue: 'Dd', wordUrdu: 'ڈبہ', wordEnglish: 'Box', frequencyHz: 523.25, strokesHint: 'Crescent curve with a small toyen above', illustration: 'house' },
  { letter: 'ذ', urduName: 'ذال', romanName: 'Zaal', phoneticCue: 'Z', wordUrdu: 'ذخیرہ', wordEnglish: 'Store', frequencyHz: 554.37, strokesHint: 'Crescent curve with one dot above', illustration: 'star' },
  { letter: 'ر', urduName: 'رے', romanName: 'Ray', phoneticCue: 'R', wordUrdu: 'ریل', wordEnglish: 'Train', frequencyHz: 587.33, strokesHint: 'Smooth descending slant tail', illustration: 'kite' },
  { letter: 'ڑ', urduName: 'ڑے', romanName: 'Rray', phoneticCue: 'Rr', wordUrdu: 'پہاڑ', wordEnglish: 'Mountain', frequencyHz: 622.25, strokesHint: 'Descending slant with toyen mark above', illustration: 'tree' },
  { letter: 'ز', urduName: 'زے', romanName: 'Zay', phoneticCue: 'Z', wordUrdu: 'زرافہ', wordEnglish: 'Giraffe', frequencyHz: 659.25, strokesHint: 'Slant tail with one dot above', illustration: 'leaf' },
  { letter: 'ژ', urduName: 'ژے', romanName: 'Zhay', phoneticCue: 'Zh', wordUrdu: 'ژالہ', wordEnglish: 'Hail', frequencyHz: 698.46, strokesHint: 'Slant tail with three dots above', illustration: 'star' },
  { letter: 'س', urduName: 'سین', romanName: 'Seen', phoneticCue: 'S', wordUrdu: 'سیب', wordEnglish: 'Apple', frequencyHz: 739.99, strokesHint: 'Two small crests flowing into a wide bowl', illustration: 'pomegranate' },
  { letter: 'ش', urduName: 'شین', romanName: 'Sheen', phoneticCue: 'Sh', wordUrdu: 'شیر', wordEnglish: 'Lion', frequencyHz: 783.99, strokesHint: 'Twin crests and wide bowl with three dots', illustration: 'sun' },
  { letter: 'ص', urduName: 'صواد', romanName: 'Suaad', phoneticCue: 'S', wordUrdu: 'صراحی', wordEnglish: 'Flask', frequencyHz: 830.61, strokesHint: 'Oval loop leading into a deep bowl', illustration: 'jug' },
  { letter: 'ض', urduName: 'ضواد', romanName: 'Zuaad', phoneticCue: 'Z', wordUrdu: 'ضیا', wordEnglish: 'Light', frequencyHz: 880.0, strokesHint: 'Oval loop and bowl with one dot above', illustration: 'lamp' },
  { letter: 'ط', urduName: 'طوئے', romanName: 'Toyen', phoneticCue: 'T', wordUrdu: 'طوطا', wordEnglish: 'Parrot', frequencyHz: 932.33, strokesHint: 'Tall vertical stem meeting a rounded base', illustration: 'leaf' },
  { letter: 'ظ', urduName: 'ظوئے', romanName: 'Zoyen', phoneticCue: 'Z', wordUrdu: 'ظروف', wordEnglish: 'Dishes', frequencyHz: 987.77, strokesHint: 'Tall stem and loop with one dot above', illustration: 'jug' },
  { letter: 'ع', urduName: 'عین', romanName: 'Ain', phoneticCue: 'A / E', wordUrdu: 'عینک', wordEnglish: 'Glasses', frequencyHz: 1046.5, strokesHint: 'Small upper arc opening into a deep belly', illustration: 'moon' },
  { letter: 'غ', urduName: 'غین', romanName: 'Ghain', phoneticCue: 'Gh', wordUrdu: 'غبارہ', wordEnglish: 'Balloon', frequencyHz: 1108.73, strokesHint: 'Upper arc and deep belly with one dot above', illustration: 'kite' },
  { letter: 'ف', urduName: 'فے', romanName: 'Fay', phoneticCue: 'F', wordUrdu: 'فوارہ', wordEnglish: 'Fountain', frequencyHz: 293.66, strokesHint: 'Small loop head into a boat tray with one dot', illustration: 'fish' },
  { letter: 'ق', urduName: 'قاف', romanName: 'Qaaf', phoneticCue: 'Q', wordUrdu: 'قلم', wordEnglish: 'Pen', frequencyHz: 329.63, strokesHint: 'Loop head into a deep bowl with two dots', illustration: 'lamp' },
  { letter: 'ک', urduName: 'کاف', romanName: 'Kaaf', phoneticCue: 'K', wordUrdu: 'کتاب', wordEnglish: 'Book', frequencyHz: 369.99, strokesHint: 'Boat curve with slanted diagonal top arm', illustration: 'house' },
  { letter: 'گ', urduName: 'گاف', romanName: 'Gaaf', phoneticCue: 'G', wordUrdu: 'گلاب', wordEnglish: 'Rose', frequencyHz: 415.3, strokesHint: 'Double slanted parallel arms over a tray', illustration: 'fruit' },
  { letter: 'ل', urduName: 'لام', romanName: 'Laam', phoneticCue: 'L', wordUrdu: 'لیموں', wordEnglish: 'Lemon', frequencyHz: 466.16, strokesHint: 'Tall vertical drop curving into a wide bowl', illustration: 'mango' },
  { letter: 'م', urduName: 'میم', romanName: 'Meem', phoneticCue: 'M', wordUrdu: 'مچھلی', wordEnglish: 'Fish', frequencyHz: 523.25, strokesHint: 'Small closed head descending vertically', illustration: 'fish' },
  { letter: 'ن', urduName: 'نون', romanName: 'Noon', phoneticCue: 'N', wordUrdu: 'نل', wordEnglish: 'Tap', frequencyHz: 587.33, strokesHint: 'Deep open bowl with one dot centered inside', illustration: 'moon' },
  { letter: 'و', urduName: 'واؤ', romanName: 'Wao', phoneticCue: 'W / O', wordUrdu: 'ورق', wordEnglish: 'Page', frequencyHz: 659.25, strokesHint: 'Rounded loop descending into a curved tail', illustration: 'leaf' },
  { letter: 'ہ', urduName: 'ہے', romanName: 'Choti Hay', phoneticCue: 'H', wordUrdu: 'ہاتھی', wordEnglish: 'Elephant', frequencyHz: 739.99, strokesHint: 'Soft teardrop loop resting on the line', illustration: 'tree' },
  { letter: 'ء', urduName: 'ہمزہ', romanName: 'Hamza', phoneticCue: 'Glottal', wordUrdu: 'آئینہ', wordEnglish: 'Mirror', frequencyHz: 830.61, strokesHint: 'Small curved hook resting above the line', illustration: 'star' },
  { letter: 'ی', urduName: 'چھوٹی یے', romanName: 'Choti Yay', phoneticCue: 'Y / I', wordUrdu: 'یکہ', wordEnglish: 'Cart', frequencyHz: 932.33, strokesHint: 'S-shaped head sweeping into a deep bowl', illustration: 'duck' },
  { letter: 'ے', urduName: 'بڑی یے', romanName: 'Bari Yay', phoneticCue: 'Ay / E', wordUrdu: 'یکساں', wordEnglish: 'Level', frequencyHz: 1046.5, strokesHint: 'Curved drop extending smoothly to the right', illustration: 'butterfly' },
];

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

export function playToneChime(frequencyHz: number): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(frequencyHz, now);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(frequencyHz * 1.5, now + 0.06);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);
    osc1.start(now);
    osc2.start(now + 0.06);
    osc1.stop(now + 0.43);
    osc2.stop(now + 0.43);
  } catch {
    // ignore Web Audio failure
  }
}

export function playAbcAudio(
  item: AbcLetterItem,
  mode: 'letter' | 'letter-and-word' = 'letter-and-word'
): void {
  playToneChime(item.frequencyHz);
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text = mode === 'letter' ? item.letter : `${item.letter}. ${item.word}`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      utterance.pitch = 1.05;
      utterance.volume = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  } catch {
    // ignore SpeechSynthesis failure
  }
}

export function playUrduAudio(
  item: UrduLetterItem,
  mode: 'letter' | 'letter-and-word' = 'letter-and-word'
): void {
  playToneChime(item.frequencyHz);
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const voices = window.speechSynthesis.getVoices();
      const urduVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ur'));
      const utterance = new SpeechSynthesisUtterance();
      if (urduVoice) {
        utterance.voice = urduVoice;
        utterance.lang = urduVoice.lang;
        utterance.text = mode === 'letter' ? item.urduName : `${item.urduName}. ${item.wordUrdu}`;
      } else {
        utterance.lang = 'en-US';
        utterance.text = mode === 'letter' ? item.romanName : `${item.romanName}. ${item.wordEnglish}`;
      }
      utterance.rate = 0.88;
      utterance.pitch = 1.04;
      utterance.volume = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  } catch {
    // ignore SpeechSynthesis failure
  }
}
