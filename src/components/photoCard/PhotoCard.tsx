import Image from "next/image";
import { PhotoInfo, BASE } from "../../data/photos";

interface IPhotoDetails {
  details: PhotoInfo
}

export default function PhotoCard({details}: IPhotoDetails) {
  return (
    <div>
      <Image
        src={`${BASE}/${details.href}`}
        alt={details.alt} width={details.width}
        height={details.height}
        className="w-3/4 lg:max-h-72 lg:w-auto"
        unoptimized />
    </div>
  )
}
