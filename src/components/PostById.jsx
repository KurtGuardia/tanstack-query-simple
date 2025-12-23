import { useQuery } from '@tanstack/react-query'

const fetchPosts = async (id) => {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
  )
  if (!response.ok) throw new Error('Error fetching posts')
  return response.json()
}

export function PostById({ id }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['posts', id],
    queryFn: () => fetchPosts(id),
    staleTime: 10000,
  })

  if (isLoading) return <p>Loading ... </p>

  if (error) return <p>Error ocurred: {error.message}</p>

  return <>{data.title}</>
}
