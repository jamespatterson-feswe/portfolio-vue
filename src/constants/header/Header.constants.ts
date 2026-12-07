export const PATHS = {
  base: {
    path: '/',
    text: 'Home',
  },
  about: {
    path: '/about',
    text: 'About',
  },
  experience: {
    path: '/experience',
    text: 'Experience',
  },
  projects: {
    path: '/projects',
    text: 'Projects',
  },
}

export enum OPTIONS {
  home = 'home',
  message = 'message',
}

export const CONNECT = {
  mailto: 'mailto:jamespatterson.swe@gmail.com?subject=Portfolio%20Inquiry',
  text: `Connect`,
}

export const MENUS = {
  close: '✕',
  open: '☰',
}

export const MESSAGE_FORM = {
  title: 'Leave a Message',
  subtitle: "I'd love to hear from you!",
  fields: {
    name: {
      label: 'Name',
      placeholder: 'Your name',
    },
    email: {
      label: 'Email',
      placeholder: 'Your email address',
      send: 'Send an email',
    },
    message: {
      label: 'Message',
      placeholder: 'Write your message...',
      leave: 'Leave a message',
    },
  },
  buttons: {
    back: 'Back',
    submit: 'Send Message',
  },
  connect: {
    greeting: `Let's Connect`,
    info: `How would you like to get in touch?`,
  },
  confirmation: {
    greeting: 'Thank you,',
    info: `We'll be in touch.`,
  },
}
