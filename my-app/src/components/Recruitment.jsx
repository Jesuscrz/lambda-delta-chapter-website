import React from 'react';
import '../styles/recruitment.css';

const Recruitment = () => {
  return (
    <div className="recruitment-page">
      <h1>Fall Recruitment</h1>
      <section className="section">
        <h2>Tabling Schedule</h2>
        <table>
          <thead>
            <tr><th>Date</th><th>Time</th><th>Location</th></tr>
          </thead>
          <tbody>
            <tr><td>September 8–12</td><td>11:00 AM – 2:00 PM</td><td>Pavilion Lawn</td></tr>
          </tbody>
        </table>
        <p>Stop by our table to meet brothers, grab recruitment info and ask any questions about joining.</p>
      </section>

      <section className="section">
        <h2>Event Schedule</h2>
        <table>
          <thead>
            <tr><th>Day</th><th>Event</th><th>Time</th><th>Location</th></tr>
          </thead>
          <tbody>
            <tr><td>Mon, Sept 15</td><td>SigCylinder</td><td>7:00 PM – 9:00 PM</td><td>Bellevue Lot</td></tr>
            <tr><td>Tue, Sept 16</td><td>Pool & BBQ</td><td>3:00 PM – 5:00 PM</td><td>UC Merced Recreation Pool</td></tr>
            <tr><td>Wed, Sept 17</td><td>Siglympics + BBQ</td><td>6:00 PM – 8:00 PM</td><td>Pavilion Lawn</td></tr>
            <tr><td>Thu, Sept 18</td><td>Taco 'Bout It</td><td>7:30 PM – 9:30 PM</td><td>COB2 170</td></tr>
            <tr><td>Fri, Sept 19</td><td>Driving Range – Apollo's Open</td><td>3:00 PM – 5:00 PM</td><td>Major Golf Sports Center</td></tr>
            <tr><td>Sat, Sept 20</td><td>Steaks with Sigs (Invite Only)</td><td>10:00 AM – 12:00 PM</td><td>SSB 160</td></tr>
          </tbody>
        </table>
        <p>Come to any event to get to know the chapter. Attendance at multiple events is encouraged!</p>
      </section>
    </div>
  );
};

export default Recruitment;
