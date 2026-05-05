import { useState } from 'react'

function AddProjectForm({ onAddProject }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !description.trim()) return
    onAddProject({
      title,
      description,
      image: image || 'https://via.placeholder.com/300x200?text=New+Project'
    })
    setTitle('')
    setDescription('')
    setImage('')
  }

  return (
    <div className="add-form">
      <h2>➕ Add New Project</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Project title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <textarea placeholder="Short description" value={description} onChange={(e) => setDescription(e.target.value)} required />
        <input type="text" placeholder="Image URL (optional)" value={image} onChange={(e) => setImage(e.target.value)} />
        <button type="submit">Add Project</button>
      </form>
    </div>
  )
}
export default AddProjectForm