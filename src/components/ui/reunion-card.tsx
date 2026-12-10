import Image from "next/image";
interface ReunionCardProps {
  title: string;
  description: string;
  image: string;
}

export default function ReunionCard({
  title,
  description,
  image,
}: ReunionCardProps) {
  return (
    <article className="border-line bg-surface overflow-hidden rounded-2xl border">
      <div className="bg-surface relative h-56 w-full">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width:768px) 1000vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-ink-soft text-sm">
              Reunion photos coming soon
            </span>
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-ink mb-3 text-xl font-bold">{title}</h3>
        <p className="text-ink-soft leading-7">{description}</p>
      </div>
    </article>
  );
}
