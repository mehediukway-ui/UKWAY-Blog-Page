export default function Feed({ posts, onPostSelect }: any) {
  let postlist = posts;
  console.log(postlist);
  return (
    <>
      {postlist.map((post: any) => (
        <article
          key={post.id}
          className="flex flex-col items-start justify-between"
        >
          <div className="grid grid-cols-2 gap-8">
            <div
              className="relative w-full"
              onClick={() => onPostSelect(post.id)}
            >
              <img
                src={post.blogImage}
                alt=""
                className="aspect-[16/9] w-full rounded-2xl bg-gray-100 object-cover sm:aspect-[2/1] lg:aspect-[3/2]"
              />

              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
            </div>

            <div className="max-w-xl">
              <div className="group relative">
                <h3
                  // onClick={}
                  className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600"
                >
                  <a href={`/blog/${post.id}`}>{post.title}</a>
                </h3>
                <div className="mt-2 flex items-center gap-x-4 text-xs">
                  <time dateTime={post.createdAt} className="text-gray-500">
                    {post.createdAt}
                  </time>
                  {/* <a
                            href={post.country}
                            className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100"
                          > */}
                  <div className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 ">
                    {post.country}
                  </div>

                  {/* </a> */}
                </div>
                <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">
                  {post.content.description}
                </p>
              </div>
            </div>
          </div>
        </article>
      ))}
    </>
  );
}
