import ClanPraiseClient from "./client-clanpraise";
import SendFeedback from "../../../../components/SendFeedback";
import { redirect, notFound } from "next/navigation";



  export async function generateMetadata({ params }) {

    //const { id, tribe, posts } = await params

    const { slug, id, tribe, posts } = await params;


    //const clan = await getClan(params.slug);

    
    console.log(id)

    const clanpraise = await fetch(`${process.env.API_URL}/headers/${id}`).then((res) => res.json())

    console.log(clanpraise)

    if (clanpraise === undefined || clanpraise === null) {

      notFound()
    }
    else {

      return {
        title: `${posts} clan praise`,
        description: clanpraise.body,
        keywords: ['clan praise', 'clan history', 'sinanatelo', 'tinanatelo', 'umlandvo'],
        
        openGraph: {
          title: `${clanpraise.title} clan praise`,
          description: clanpraise.body,
          url: `http://192.168.1.172:3000/tinanatelo/${clanpraise.title}/${clanpraise.id}`,
          images: [
            {
              url: [`http://192.168.1.172:3000/og/${id}`],
              width: 1200,
              height: 630,
            },
          ],
          type: 'article',
        },
        
        twitter: {
          card: 'summary_large_image',
          title: `${clanpraise.title} clan praise`,
          description: clanpraise.body,
          images: [`http://192.168.1.172:3000/og/${id}`],
        },
      };
    }
  }


  export default async function ClanPraisePage({params}) {

    const { id, tribe, posts } = await params;

    const clanpraise = await fetch(`${process.env.API_URL}/headers/${id}`).then((res) => res.json())

    //const dynamicRoutes = await fetch(`${process.env.API_URL}/posts`).then((res) => res.json())

    //console.log(dynamicRoutes)

    console.log(clanpraise)

    if (clanpraise === undefined || clanpraise === null) {

         redirect(`/${tribe}/${posts}`);
    }
    else {

      return (
          <div>
          <ClanPraiseClient />
          </div>
      )
    }
    
}


/*export async function generateStaticParams() {
  const posts = await prisma.post.findMany({
    select: {
      id: true,
      tribe: true,
      clan: true,
    },
  })

   const clanpraise = await fetch(`${process.env.API_URL}/posts`).then((res) => res.json())

  return posts.map((post) => ({
    id: post.id.toString(),
    tribe: post.tribe,
    clanname: post.clan,
  }))
}*/

        