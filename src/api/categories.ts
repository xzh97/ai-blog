import { supabase } from '../lib/supabase'
import { Category } from '../types'

export const getCategories = async (): Promise<Category[]> => {
  // 先获取所有分类
  const { data: categories, error: categoriesError } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  if (categoriesError) {
    console.error('Error fetching categories:', categoriesError)
    throw categoriesError
  }

  // 为每个分类计算文章数量
  const categoriesWithCount = await Promise.all(
    (categories || []).map(async (category) => {
      const { count, error } = await supabase
        .from('posts')
        .select('*', { count: 'exact', head: true })
        .eq('category_id', category.id)

      if (error) {
        console.error(`Error counting posts for category ${category.id}:`, error)
      }

      return {
        id: category.id,
        name: category.name,
        postCount: count || 0,
      }
    })
  )

  return categoriesWithCount
}
