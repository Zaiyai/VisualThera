type RoomButtonProps = {
  name: string;
  onClick: () => void;
  selected?: boolean;
};

export default function RoomButton({ name, selected = false, onClick }: RoomButtonProps) {
  return (
    <>
      {!selected ? 
      
      // Not Selected
      <button className="font-mono cursor-pointer m-5 border text-white px-4 py-2 rounded-xl" onClick={onClick}>
          { name }
      </button> 
      
      :

      // Selected
      <button className="font-mono cursor-pointer m-5 border text-black px-4 py-2 rounded-xl bg-white" onClick={onClick}>
          { name }
      </button>
      }
    </>
  );
}
