import React from 'react';
import '../styles/recruitment.css';

import bidDay from '../assets/images/bidDaySpring2024.jpg';
import nominee from '../assets/images/balford-nominee-temp.jpg';
import collin from '../assets/images/collinoneil.jpg';
import krach from '../assets/images/krach2024-peterson-bob.jpg';
import speech from '../assets/images/nieceBidDaySpeechSpring2024.jpg';
import derby from '../assets/images/philanthropy/Derby_Days_Recap_2025.png';

const events = [
  {
    name: 'SigCylinder',
    date: 'Mon, Sept 15',
    time: '7:00 PM – 9:00 PM',
    location: 'Bellevue Lot',
    image: nominee,
  },
  {
    name: 'Pool & BBQ',
    date: 'Tue, Sept 16',
    time: '3:00 PM – 5:00 PM',
    location: 'UC Merced Recreation Pool',
    image: bidDay,
  },
  {
    name: 'Siglympics + BBQ',
    date: 'Wed, Sept 17',
    time: '6:00 PM – 8:00 PM',
    location: 'Pavilion Lawn',
    image: collin,
  },
  {
    name: "Taco 'Bout It",
    date: 'Thu, Sept 18',
    time: '7:30 PM – 9:30 PM',
    location: 'COB2 170',
    image: krach,
  },
  {
    name: "Driving Range – Apollo's Open",
    date: 'Fri, Sept 19',
    time: '3:00 PM – 5:00 PM',
    location: 'Major Golf Sports Center',
    image: speech,
  },
  {
    name: 'Steaks with Sigs (Invite Only)',
    date: 'Sat, Sept 20',
    time: '10:00 AM – 12:00 PM',
    location: 'SSB 160',
    image: derby,
  },
];

const Recruitment = () => (
  <div className="recruitment-page">
    <div className="recruitment-heading">
      <span className="greek-letters">ΣΧ</span>
      <h1>Recruitment Fall 2025</h1>
    </div>
    <blockquote className="recruitment-quote">
      <p>
        “Men join fraternities, leaders of men join Sigma Chi.”{' '}
        <cite>— John Wayne</cite>
      </p>
    </blockquote>

    <section className="section">
      <h2>Event Schedule</h2>
      <div className="events-grid">
        {events.map(({ name, date, time, location, image }) => (
          <div key={name} className="event-card">
            <img
              src={image}
              srcSet={`${image} 1x, ${image} 2x`}
              alt={name}
              loading="lazy"
            />
            <h3>{name}</h3>
            <p>{date}</p>
            <p>{time}</p>
            <p>{location}</p>
          </div>
        ))}
      </div>
      <p className="note">
        Join us at any event to get to know the chapter — attending multiple is
        encouraged!
      </p>
    </section>
  </div>
);

export default Recruitment;
