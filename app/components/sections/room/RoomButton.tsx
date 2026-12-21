type RoomButtonProps = {
  name: string;
};

export default function RoomButton({ name }: RoomButtonProps) {
  return (
    <button className="font-mono cursor-pointer m-5 border text-white px-4 py-2 rounded-xl" >
        { name }
    </button>
  );
}
