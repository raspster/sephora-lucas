import Image from "next/image"

export default function Banner() {
  return (
    <div className="w-full overflow-hidden">
      <div className="relative">
        <Image
          src="https://wepink.vtexassets.com/assets/vtex.file-manager-graphql/images/655212de-f65a-4bfe-8647-768618400c14___ad26885bd329a0db9fbfe859a149df04.png"
          alt=""
          width={1200}
          height={400}
          className="w-full h-auto object-cover"
          priority
        />
      </div>
    </div>
  )
}
