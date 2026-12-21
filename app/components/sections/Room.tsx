import Image from "next/image";
import roomImg from '@/assets/rom/rom.png'
import headImg from '@/assets/gitar/head.png'

interface UserCardProps {
  type: string; 
}

export default function Room() {
  return (
    <div>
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
      <div className="fixed inset-0 z-50 pointer-events-none flex items-center">
        <Image
          src={headImg}
          alt="headPNG"
          style={{
            width: '100%',
            height: 'auto',
          }}
          
          />
      </div>
    </div>
  );
}
