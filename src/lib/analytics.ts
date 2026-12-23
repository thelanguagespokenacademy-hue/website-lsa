export type AnalyticsEventType =
  | 'screen_view'
  | 'option_view'
  | 'button_click'
  | 'modal_open'
  | 'modal_close'
  | 'tab_select'
  | 'slide_change'
  | 'form_submit'
  | 'outbound_click';

export type InterestCategory =
  | 'kids_program'
  | 'womens_program'
  | 'teacher_track'
  | 'trial_booking'
  | 'certificates'
  | 'stories'
  | 'general_info'
  | 'contact';

export interface TrackEventInput {
  eventType: AnalyticsEventType;
  eventName: string;
  label: string;
  screen?: string;
  section?: string;
  optionKey?: string;
  interestCategory?: InterestCategory;
  course?: string;
  metadata?: string;
}

function toSafeEventName(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9_.:-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 100);
  if (cleaned.length >= 2) return cleaned;
  return `ev_${cleaned || 'action'}`;
}

function truncateText(raw: string | undefined, max: number): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.replace(/\s+/g, ' ').trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, max);
}

export function getScreenInfo(pathname: string): {
  eventName: string;
  label: string;
  interestCategory: InterestCategory;
} {
  switch (pathname) {
    case '/':
      return {
        eventName: 'screen_home',
        label: 'Home Screen',
        interestCategory: 'general_info',
      };
    case '/programs':
      return {
        eventName: 'screen_programs',
        label: 'Programs Screen',
        interestCategory: 'general_info',
      };
    case '/kids-program':
      return {
        eventName: 'screen_kids_program',
        label: 'Kids Program Screen',
        interestCategory: 'kids_program',
      };
    case '/english':
      return {
        eventName: 'screen_english_courses',
        label: 'English Courses Screen',
        interestCategory: 'womens_program',
      };
    case '/teachers':
      return {
        eventName: 'screen_teachers',
        label: 'Our Teachers Screen',
        interestCategory: 'teacher_track',
      };
    case '/children':
      return {
        eventName: 'screen_children_studio',
        label: 'Children Alphabet Studio Screen',
        interestCategory: 'kids_program',
      };
    case '/take-class':
      return {
        eventName: 'screen_take_class',
        label: 'Take Class Live Classroom Screen',
        interestCategory: 'trial_booking',
      };
    case '/certificates':
      return {
        eventName: 'screen_certificates',
        label: 'Student Certificates Screen',
        interestCategory: 'certificates',
      };
    case '/stories':
      return {
        eventName: 'screen_stories',
        label: 'Student Stories Screen',
        interestCategory: 'stories',
      };
    case '/about':
      return {
        eventName: 'screen_about',
        label: 'Our Difference Screen',
        interestCategory: 'general_info',
      };
    case '/journey':
      return {
        eventName: 'screen_journey',
        label: 'Learning Journey Screen',
        interestCategory: 'general_info',
      };
    case '/contact':
      return {
        eventName: 'screen_contact',
        label: 'Book Free Demo Screen',
        interestCategory: 'trial_booking',
      };
    default:
      return {
        eventName: `screen_${pathname.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'unknown'}`,
        label: `Screen ${pathname}`,
        interestCategory: 'general_info',
      };
  }
}

export function inferInterestCategory({
  text = '',
  course = '',
  href = '',
  sectionId = '',
  screen = '/',
}: {
  text?: string;
  course?: string;
  href?: string;
  sectionId?: string;
  screen?: string;
}): InterestCategory {
  const combined = `${course} ${text} ${href} ${sectionId}`.toLowerCase();

  if (
    combined.includes('kid') ||
    combined.includes('child') ||
    combined.includes('ages 4') ||
    combined.includes('ages 7') ||
    combined.includes('ages 10') ||
    combined.includes('ages 12') ||
    combined.includes('little explorer') ||
    combined.includes('young speaker') ||
    combined.includes('smart communicator') ||
    combined.includes('young but advanced') ||
    combined.includes('parent')
  ) {
    return 'kids_program';
  }

  if (
    combined.includes('women') ||
    combined.includes('female') ||
    combined.includes('ladies') ||
    combined.includes('/english')
  ) {
    return 'womens_program';
  }

  if (
    combined.includes('teacher') ||
    combined.includes('educator') ||
    combined.includes('trainer')
  ) {
    return 'teacher_track';
  }

  if (combined.includes('certif') || sectionId === 'certificates') {
    return 'certificates';
  }

  if (
    combined.includes('stori') ||
    combined.includes('story') ||
    combined.includes('voice') ||
    combined.includes('classwork') ||
    combined.includes('exercise') ||
    combined.includes('difference') ||
    sectionId === 'voices' ||
    sectionId === 'classwork' ||
    sectionId === 'why'
  ) {
    return 'stories';
  }

  if (
    combined.startsWith('tel:') ||
    combined.startsWith('mailto:') ||
    combined.includes('call 0348') ||
    combined.includes('@gmail.com')
  ) {
    return 'contact';
  }

  if (
    combined.includes('demo') ||
    combined.includes('trial') ||
    combined.includes('enroll') ||
    combined.includes('register') ||
    combined.includes('whatsapp') ||
    combined.includes('chat') ||
    combined.includes('/contact')
  ) {
    return 'trial_booking';
  }

  return getScreenInfo(screen).interestCategory;
}

function sendMetaPixelEvent(params: {
  eventType: AnalyticsEventType;
  eventName: string;
  label: string;
  screen: string;
  interestCategory: InterestCategory;
  course?: string;
}): void {
  if (typeof window === 'undefined') return;
  const fbq = (window as Window & { fbq?: (...args: unknown[]) => void }).fbq;
  if (typeof fbq !== 'function') return;

  const { eventType, eventName, label, screen, interestCategory, course } = params;
  const contentName = course || label;

  if (eventType === 'form_submit') {
    fbq('track', 'Lead', {
      content_name: contentName,
      content_category: interestCategory,
      page_path: screen,
    });
    return;
  }

  if (
    (eventType === 'modal_open' && eventName === 'open_booking_modal') ||
    (eventType === 'screen_view' && screen === '/contact')
  ) {
    fbq('track', 'InitiateCheckout', {
      content_name: contentName,
      content_category: interestCategory,
      page_path: screen,
    });
    return;
  }

  if (
    eventType === 'outbound_click' &&
    (eventName.includes('whatsapp') ||
      eventName.includes('phone') ||
      eventName.includes('email') ||
      interestCategory === 'contact' ||
      interestCategory === 'trial_booking')
  ) {
    fbq('track', 'Contact', {
      content_name: contentName,
      content_category: interestCategory,
      page_path: screen,
    });
    return;
  }

  if (
    (eventType === 'screen_view' &&
      [
        '/programs',
        '/kids-program',
        '/children',
        '/english',
        '/teachers',
        '/certificates',
        '/stories',
        '/about',
        '/journey',
      ].includes(screen)) ||
    (eventType === 'modal_open' && eventName === 'open_image_preview') ||
    eventType === 'tab_select'
  ) {
    fbq('track', 'ViewContent', {
      content_name: contentName,
      content_category: interestCategory,
      page_path: screen,
    });
  }
}

export function trackEvent(input: TrackEventInput): void {
  if (typeof window === 'undefined') return;

  const screen = truncateText(input.screen ?? window.location.pathname, 80) || '/';
  const label = truncateText(input.label, 140) || input.eventName;
  const section = truncateText(input.section, 80);
  const course = truncateText(input.course, 140);
  const safeEventName = toSafeEventName(input.eventName);
  const interestCategory =
    input.interestCategory ??
    inferInterestCategory({ text: label, course, sectionId: section, screen });

  sendMetaPixelEvent({
    eventType: input.eventType,
    eventName: safeEventName,
    label,
    screen,
    interestCategory,
    course,
  });
}
