import { supabase } from '../lib/supabase'
import { Post, GetPostsParams, PostsResponse } from '../types'

export const getPosts = async (params: GetPostsParams = {}): Promise<Post[]> => {
  // 如果有分类筛选，先通过分类 ID 查询
  let categoryId: number | null = null
  if (params.category) {
    const { data: categoryData } = await supabase
      .from('categories')
      .select('id')
      .eq('name', params.category)
      .single()
    
    if (categoryData) {
      categoryId = categoryData.id
    }
  }

  // 如果有标签筛选，先通过标签 ID 查询文章 ID
  let postIds: number[] | null = null
  if (params.tag) {
    const { data: tagData } = await supabase
      .from('tags')
      .select('id')
      .eq('name', params.tag)
      .single()
    
    if (tagData) {
      const { data: postTagsData } = await supabase
        .from('post_tags')
        .select('post_id')
        .eq('tag_id', tagData.id)
      
      if (postTagsData) {
        postIds = postTagsData.map(pt => pt.post_id)
      }
    }
  }

  // 构建查询
  let query = supabase
    .from('posts')
    .select(`
      *,
      category:categories(*),
      tags:post_tags(
        tag:tags(*)
      )
    `, { count: 'exact' })
    .order('created_at', { ascending: false })

  // 按分类筛选
  if (categoryId !== null) {
    query = query.eq('category_id', categoryId)
  }

  // 按标签筛选
  if (postIds !== null && postIds.length > 0) {
    query = query.in('id', postIds)
  } else if (postIds !== null && postIds.length === 0) {
    // 如果标签存在但没有关联文章，返回空数组
    return []
  }

  // 分页处理
  if (params.page) {
    const page = params.page
    const pageSize = params.pageSize || 10
    const from = (page - 1) * pageSize
    const to = from + pageSize - 1
    query = query.range(from, to)
  } else if (params.limit) {
    // 限制数量（如果没有分页）
    query = query.limit(params.limit)
  }

  const { data, error, count } = await query

  if (error) {
    console.error('Error fetching posts:', error)
    throw error
  }

  // 转换数据格式
  return (data || []).map((post: any) => ({
    id: post.id,
    title: post.title,
    content: post.content,
    excerpt: post.excerpt,
    category: post.category ? {
      id: post.category.id,
      name: post.category.name,
    } : undefined,
    tags: post.tags?.map((pt: any) => ({
      id: pt.tag.id,
      name: pt.tag.name,
    })) || [],
    createdAt: post.created_at,
    updatedAt: post.updated_at,
  }))
}

export const getPostsWithPagination = async (params: GetPostsParams = {}): Promise<PostsResponse> => {
  const page = params.page || 1
  const pageSize = params.pageSize || 10

  // 如果有分类筛选，先通过分类 ID 查询
  let categoryId: number | null = null
  if (params.category) {
    const { data: categoryData } = await supabase
      .from('categories')
      .select('id')
      .eq('name', params.category)
      .single()
    
    if (categoryData) {
      categoryId = categoryData.id
    }
  }

  // 如果有标签筛选，先通过标签 ID 查询文章 ID
  let postIds: number[] | null = null
  if (params.tag) {
    const { data: tagData } = await supabase
      .from('tags')
      .select('id')
      .eq('name', params.tag)
      .single()
    
    if (tagData) {
      const { data: postTagsData } = await supabase
        .from('post_tags')
        .select('post_id')
        .eq('tag_id', tagData.id)
      
      if (postTagsData) {
        postIds = postTagsData.map(pt => pt.post_id)
      }
    }
  }

  // 构建计数查询
  let countQuery = supabase
    .from('posts')
    .select('*', { count: 'exact', head: true })

  // 按分类筛选
  if (categoryId !== null) {
    countQuery = countQuery.eq('category_id', categoryId)
  }

  // 按标签筛选
  if (postIds !== null && postIds.length > 0) {
    countQuery = countQuery.in('id', postIds)
  } else if (postIds !== null && postIds.length === 0) {
    return {
      posts: [],
      total: 0,
      page,
      pageSize,
      totalPages: 0,
    }
  }

  const { count } = await countQuery

  // 获取分页数据
  const posts = await getPosts({ ...params, page, pageSize })

  return {
    posts,
    total: count || 0,
    page,
    pageSize,
    totalPages: Math.ceil((count || 0) / pageSize),
  }
}

export const getPostById = async (id: string | number): Promise<Post> => {
  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      category:categories(*),
      tags:post_tags(
        tag:tags(*)
      )
    `)
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error fetching post:', error)
    throw error
  }

  if (!data) {
    throw new Error('Post not found')
  }

  // 转换数据格式
  return {
    id: data.id,
    title: data.title,
    content: data.content,
    excerpt: data.excerpt,
    category: data.category ? {
      id: data.category.id,
      name: data.category.name,
    } : undefined,
    tags: data.tags?.map((pt: any) => ({
      id: pt.tag.id,
      name: pt.tag.name,
    })) || [],
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  }
}
