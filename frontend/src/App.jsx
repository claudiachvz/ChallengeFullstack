import React, { useEffect, useState } from 'react'
import { api } from './api'

export default function App(){
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState('')
  const [categories, setCategories] = useState('')
  const [archivedView, setArchivedView] = useState(false)
  const [filterTag, setFilterTag] = useState('')
  const [filterCategory, setFilterCategory] = useState('')

  async function load(){
    const q = new URLSearchParams();
    if (archivedView) q.set('archived','true');
    if (filterTag) q.set('tag', filterTag);
    if (filterCategory) q.set('category', filterCategory);
    const res = await api(`/notes?${q.toString()}`)
    setNotes(await res.json())
  }

  useEffect(()=>{ load() }, [archivedView, filterTag, filterCategory])

  async function handleCreate(e){
    e.preventDefault();
    const t = tags.split(',').map(s=>s.trim()).filter(Boolean);
    const c = categories.split(',').map(s=>s.trim()).filter(Boolean);
    const res = await api('/notes', { method:'POST', body: JSON.stringify({ title, content, tags: t, categories: c }), headers:{'Content-Type':'application/json'} })
    if (res.ok) { setTitle(''); setContent(''); setTags(''); setCategories(''); load(); }
  }

  async function toggleArchive(id, target){
    await api(`/notes/${id}/archive`, { method:'PATCH', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ archived: target }) })
    load()
  }

  async function remove(id){
    await api(`/notes/${id}`, { method:'DELETE' })
    load()
  }

  return (
    <div className="container">
      <h1>Challenger Notes</h1>
      <div className="controls">
        <label>
          <input type="checkbox" checked={archivedView} onChange={e=>setArchivedView(e.target.checked)} /> Show archived
        </label>
        <input placeholder="Filter by tag" value={filterTag} onChange={e=>setFilterTag(e.target.value)} />
        <input placeholder="Filter by category" value={filterCategory} onChange={e=>setFilterCategory(e.target.value)} />
        <button onClick={()=>{ setFilterTag(''); setFilterCategory(''); load() }}>Clear</button>
      </div>

      <form onSubmit={handleCreate} className="note-form">
        <input required placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <textarea placeholder="Content" value={content} onChange={e=>setContent(e.target.value)} />
        <input placeholder="Tags (comma separated)" value={tags} onChange={e=>setTags(e.target.value)} />
        <input placeholder="Categories (comma separated)" value={categories} onChange={e=>setCategories(e.target.value)} />
        <button>Create</button>
      </form>

      <ul className="notes">
        {notes.map(n=> (
          <li key={n.id} className={n.archived ? 'archived' : ''}>
            <div className="head">
              <strong>{n.title}</strong>
              <div className="actions">
                <button onClick={()=>toggleArchive(n.id, !n.archived)}>{n.archived ? 'Unarchive' : 'Archive'}</button>
                <button onClick={()=>remove(n.id)}>Delete</button>
              </div>
            </div>
            <div className="content">{n.content}</div>
            <div className="tags">{(n.tags||[]).map(t=> <span key={t.id} className="tag">{t.name}</span>)}</div>
            <div className="categories">{(n.categories||[]).map(c=> <span key={c.id} className="category">{c.name}</span>)}</div>
          </li>
        ))}
      </ul>

    </div>
  )
}
