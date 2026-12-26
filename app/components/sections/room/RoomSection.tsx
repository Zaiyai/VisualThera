'use client';

import Room from './Room'
import RoomButton from './RoomButton';
import { useState } from "react";


export default function RoomSection() {
  const [selectedRoom, setSelectedRoom] = useState("Lounge");
  const rooms = ["Lounge", "Music Room", "Art Room", "Bedroom", "Maintenance"];
  
  return (
    <>
      <Room />
      <div>
        {rooms.map((room) => (
          <RoomButton key={room} name={room} 
            selected={selectedRoom == room}
            onClick={() => setSelectedRoom(room) }/>
        ))}
      </div>
    </>
  );
}
