import Image from "next/image";
import roomImg from '@/assets/rom/rom.png'
import headImg from '@/assets/gitar/head.png'

interface UserCardProps {
  type: string; 
}

export default function Room() {
  return (
    <>
      <Image
            src={roomImg}
            alt="RoomPNG"
            sizes="100vw"
            loading="eager"
            style={{
              width: '100%',
              height: 'auto',
            }}
        />
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-4">
        <div className="relative h-3/4 w-3/4">
          <Image
            src={headImg}
            fill
            alt="headPNG"
            sizes="100vw"
            className="object-contain"
            />
        </div>
      </div>
    </>
  );
}
