import { useQuery } from '@tanstack/react-query'

const fetchPosts = async () => {
  const response = await fetch(
    'https://jsonplaceholder.typicode.com/posts',
  )
  if (!response.ok) throw new Error('Error fetching posts')
  return response.json()
}

export function Posts() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
    staleTime: 10000,
  })

  if (isLoading) return <p>Loading ... </p>

  if (error) return <p>Error ocurred: {error.message}</p>

  return (
    <>
      {data?.map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}
    </>
  )
}
