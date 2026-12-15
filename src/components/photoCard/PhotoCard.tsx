'use client';

import Image from "next/image";
import { PhotoInfo, BASE } from "../../data/photos";
import { XIcon } from "@phosphor-icons/react";
import { useState } from "react";

interface IPhotoDetails {
  details: PhotoInfo
}

export default function PhotoCard({details}: IPhotoDetails) {
  const [expanded, setExpanded] = useState<boolean>(false);

  return (
    <figure
      className={expanded ? `fixed w-full h-full top-0 left-0 bg-neutral-800/90 flex flex-col justify-center` : ``}
    >
        {expanded &&
          <button
            className="fixed top-4 right-4 text-white cursor-pointer hover:text-neutral-300"
            aria-label="Collapse image"
            aria-expanded={expanded}
            onClick={() => setExpanded(false)}
          >
            <XIcon size={32} />
          </button>
        }
        <Image
          src={`${BASE}/${details.href}`}
          alt={details.alt} width={details.width}
          height={details.height}
          className={expanded ? `max-h-4/5 w-auto align-middle ml-auto mr-auto` : `w-3/4 lg:max-h-72 lg:w-auto`}
          onClick={() => setExpanded(true)}
          unoptimized />
        {expanded && 
          <figcaption className="text-white text-center">
            <p>{details.description}</p>
            <p>Camera: {details.camera}</p>
            {details.film && <p>Film: {details.film}</p>}
          </figcaption>
        }
        
    </figure>
  )
}
