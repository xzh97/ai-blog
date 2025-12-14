import { supabase } from '../lib/supabase'
import { Tag } from '../types'

export const getTags = async (): Promise<Tag[]> => {
  // 先获取所有标签
  const { data: tags, error: tagsError } = await supabase
    .from('tags')
    .select('*')
    .order('name')

  if (tagsError) {
    console.error('Error fetching tags:', tagsError)
    throw tagsError
  }

  // 为每个标签计算文章数量
  const tagsWithCount = await Promise.all(
    (tags || []).map(async (tag) => {
      const { count, error } = await supabase
        .from('post_tags')
        .select('*', { count: 'exact', head: true })
        .eq('tag_id', tag.id)

      if (error) {
        console.error(`Error counting posts for tag ${tag.id}:`, error)
      }

      return {
        id: tag.id,
        name: tag.name,
        postCount: count || 0,
      }
    })
  )

  return tagsWithCount
}
