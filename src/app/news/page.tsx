import Image from "next/image"

export default function NewsPage() {
    return (
        <>
            <section className="relative bg-[#1A4D2E] text-gold text-center py-16 px-8 min-h-[400px] flex flex-col items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/cygnus005.jpg"
                        alt="News Hero"
                        fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                        className="object-cover opacity-40 mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-[#1A4D2E]/60" />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-md">
                        Scout News & Blog
                    </h1>
                    <p className="text-xl md:text-2xl text-white drop-shadow-md">
                        Stay updated with our latest projects, stories, and scouting tips
                    </p>
                </div>
            </section>

            <section className="py-16 px-8 bg-white text-center">
                <h2 className="text-3xl text-primary font-bold mb-12">Latest Articles</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
                    {articles.map((article, index) => (
                        <article
                            key={index}
                            className="bg-white rounded-[12px] overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left h-full flex flex-col"
                        >
                            <div className="relative h-[180px] w-full">
                                <Image
                                    src={article.image}
                                    alt={article.title}
                                    fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                                    className="object-cover"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl text-primary mb-3 font-bold">
                                    {article.title}
                                </h3>
                                <p className="text-sm text-[#333] leading-relaxed">
                                    {article.excerpt}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>

                <p className="text-[#333]">
                    Have a story to share? Contact us to feature your scouting journey on
                    our blog.
                </p>
            </section>
        </>
    )
}

const articles = [
    {
        title: "Westlands Scouts Day",
        image: "/images/westlands.jpg",
        excerpt:
            '"What a day! From laughter-filled games to heartwarming moments, our Westlands Scouts Open Day was a whirlwind of joy, connection, and unforgettable memories. A huge shoutout to everyone who made it magical—our amazing scouters, enthusiastic Teachers, and fantastic parents. Together, we proved that fun has no limits!',
    },
    {
        title: "Animal Welfare and safety",
        image: "/images/orangutan.jpg",
        excerpt:
            '"Take nothing but pictures, leave nothing but footprints, kill nothing but time."',
    },
    {
        title: "Member Spotlight: Sharma",
        image: "/images/happiness.jpg",
        excerpt:
            '"You’re the human equivalent of a confetti cannon—exploding color and joy everywhere! So proud to have you."',
    },
    {
        title: "Mood after camp😂",
        image: "/images/mood.jpg",
        excerpt:
            '"It was just another sunny afternoon after camp, my tent held in my hands and immersed in deep thoughts, when I heard it—the deep, rhythmic bass thumping from a distance. My ears perked up. That wasn’t just any beat; that was Nganya magic..."',
    },
    {
        title: "Miss commonwealth Kenya",
        image: "/images/Miss common wealth/beauty01.jpg",
        excerpt:
            "This isn't your average commercial pageant. It's a vibrant, global community where ordinary young women and men become critical levers of action, sparking a new wave of dynamic, intergenerational leadership globally",
    },
    {
        title: "Environmental Conservation",
        image: "/images/mazingira day/mazingira001.jpg",
        excerpt:
            '"I am delighted to share that in celebration of Mazingira Day , we joined hands with esteemed stakeholders at Alliance High School... Together, we marked this important day by planting 2,000 assorted tree seedlings..." Max-JSL',
    },
]
