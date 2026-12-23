import Room from './Room'
import RoomButton from './RoomButton';

export default function RoomSection() {
  return (
    <>
      <Room />
      <div>
        <RoomButton name="Lounge"/>
        <RoomButton name="Music Room"/>
        <RoomButton name="Art Room"/>
        <RoomButton name="Bed Room"/>
        <RoomButton name="Maintenance"/>
      </div>
    </>
  );
}
