import { brandPhoto } from '../utils/photo';

/**
 * Text and pictures for the portfolio page.
 * The pictures are computer renders in the Rally Place colours, except `venue`, which is the club's own render.
 * Everything here is SAMPLE content until the club confirms it.
 * Set `isSample` to false once it has been replaced with real details.
 */
export const siteContent = {
  isSample: true,
  heroPhoto: brandPhoto('hero'),
  about: {
    title: 'Your place to rally',
    paragraphs: [
      'Rally Place is one big, bright hall: full-size courts, daylight from the roof and a lounge beside the play.',
      'Come for an hour before work, book an evening with friends, or bring the family on a weekend. Beginners are as welcome as regulars.',
    ],
    quotePhoto: brandPhoto('top'),
    quote: 'Easy to learn in an afternoon, hard to stop playing.',
    photoLabel: 'The Rally Place hall, with its coral beams and blue walls',
    photo: brandPhoto('venue'),
  },
  gallery: [
    { caption: 'The hall by day', url: brandPhoto('hall') },
    { caption: 'On the line', url: brandPhoto('line') },
    { caption: 'Over the net', url: brandPhoto('net') },
    { caption: 'Paddle down, game won', url: brandPhoto('paddle') },
    { caption: 'Under the lights', url: brandPhoto('night') },
    { caption: 'One more basket', url: brandPhoto('balls') },
  ],
  amenities: [
    { name: 'Lounge', detail: 'Tables and seats along the courts.' },
    { name: 'Changing rooms and showers', detail: 'Freshen up before you head out.' },
    { name: 'Lockers', detail: 'Keep your bag safe while you play.' },
    { name: 'Paddle and ball rental', detail: 'Arrive empty-handed and still play.' },
    { name: 'Refreshments', detail: 'Cold water, coffee and light snacks.' },
    { name: 'Parking', detail: 'On site, for members and guests.' },
  ],
  programs: [
    { name: 'Open play', photo: brandPhoto('side'), schedule: 'Saturdays, 7 to 10 AM', detail: 'Join a rotation and meet other players. All levels, no partner needed.' },
    { name: 'Coaching', photo: brandPhoto('balls'), schedule: 'By appointment', detail: 'One-on-one or small group sessions covering serves, dinks and court position.' },
    { name: 'Private events', photo: brandPhoto('night'), schedule: 'Ask for available dates', detail: 'Company sports days and celebrations, with courts reserved for your group.' },
    { name: 'Tournaments', photo: brandPhoto('lean'), schedule: 'Announced ahead', detail: 'Friendly doubles brackets for beginner and intermediate players.' },
  ],
  extras: [
    { name: 'Paddle rental, per session', price: 100 },
    { name: 'Balls, set of three', price: 80 },
    { name: 'Coaching, per hour', price: 800 },
    { name: 'Open play, per player', price: 200 },
  ],
  rules: [
    { title: 'Cancellation', text: 'Tell us at least 24 hours ahead to move your booking to another time.' },
    { title: 'Rain or shine', text: 'The courts are indoors, so your game goes ahead in any weather.' },
    { title: 'Late arrival', text: 'Your booking ends at the scheduled time, even if play starts late.' },
    { title: 'Footwear', text: 'Wear non-marking court shoes. No slippers or black soles.' },
    { title: 'Children', text: 'Players under 12 should be accompanied by an adult.' },
    { title: 'Food and drink', text: 'Water is welcome courtside. Please keep food in the lounge.' },
  ],
  faqs: [
    { question: 'Do I need an account to book?', answer: 'No. Pick a time, enter your name and mobile number, and attach your payment screenshot.' },
    { question: 'When is my booking confirmed?', answer: 'After we check your payment. We will text you once it is confirmed.' },
    { question: 'I have never played. Can I still come?', answer: 'Yes. The rules take a few minutes to learn, and coaching is available if you would like a start.' },
    { question: 'What should I bring?', answer: 'Court shoes, comfortable clothes and water. Paddles and balls can be rented.' },
    { question: 'How many people can play on one court?', answer: 'Two for singles or four for doubles.' },
  ],
  /** The map follows the address in Admin > Settings. While that is still the placeholder, it shows this place. */
  map: { placeholderAddress: 'Street, Barangay, City', samplePlace: 'Rizal Park, Manila, Philippines' },
  directions: 'Add landmarks and commute or driving directions here.',
};
