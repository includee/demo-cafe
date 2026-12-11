import { images } from './images'

/** "A day at Hinata" slider. Edit times, copy and photos freely. */
export const day = [
  { hour: 8, time: '08:00', title: 'The first bake', text: 'Shutters up. The room smells of butter and toasted flour, and the croissants are still too hot to hold.', pick: 'Butter Croissant', photo: images.seasonal, bg: '#efe3cc', ink: '#2b1e16' },
  { hour: 10, time: '10:00', title: 'The sunlit hour', text: 'The window seat catches the light. Pour-overs drip slowly and nobody is in a hurry.', pick: 'Hand Pour-over', photo: images.storyPortrait, bg: '#f4eee2', ink: '#2b1e16' },
  { hour: 12, time: '12:30', title: 'Long lunch', text: 'Small plates, shared. Warm focaccia, whipped feta and one more flat white.', pick: 'Whipped Feta & Honey', photo: images.signatureBreakfast, bg: '#d9ceb2', ink: '#2b1e16' },
  { hour: 15, time: '15:00', title: 'Matcha o’clock', text: 'The afternoon dip meets its match: a bowl of ceremonial green, whisked to order.', pick: 'Matcha Latte', photo: images.signatureMatcha, bg: '#3a4130', ink: '#f4eee2' },
  { hour: 17, time: '17:30', title: 'Last light', text: 'Tiramisu for the road. The grinder goes quiet and the shadows get long.', pick: 'Tiramisu', photo: images.signatureDessert, bg: '#2b1e16', ink: '#f4eee2' },
]

export const marquee = ['Roasted weekly', 'Baked at dawn', 'Whisked to order', 'Slow mornings', '日向の珈琲']
