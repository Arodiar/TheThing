
import { Navigate, Outlet, useOutletContext, useParams } from 'react-router-dom'
import type { Note } from '../App'
interface NoteLayoutProps {
    notes: Note[]
}
const NoteLayout = ({ notes }: NoteLayoutProps) => {
    const { id } = useParams()
    const note = notes.find(n => n.id === id)
    if (note == null) return <Navigate to="/" replace />
    return <Outlet context={note} />
}

export const useNote = () => {
    return useOutletContext<Note>()
}


export default NoteLayout