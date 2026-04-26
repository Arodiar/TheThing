import { useMemo, useState } from "react"
import { Badge, Button, Card, Col, Form, Modal, Row, Stack } from "react-bootstrap"
import { Link } from "react-router-dom"
import ReactSelect from "react-select"
import type { Tag } from "../App"
import styles from "./NoteList.module.css"
interface EditTagsModalProps {
    availableTags: Tag[]
    show: boolean
    handleClose: () => void
    deleteTag: (id: string) => void
    updateTag: (id: string, label: string) => void
}
interface NoteListProp {
    availableTags: Tag[]
    notes: SimplifiedNote[]
    deleteTag: (id: string) => void
    updateTag: (id: string, label: string) => void
}
interface SimplifiedNote {
    tags: Tag[]
    title: string
    id: string
}

const NoteList = ({ availableTags, notes, deleteTag, updateTag }: NoteListProp) => {
    const [selectedTags, setSelectedTags] = useState<Tag[]>([])
    const [title, setTitle] = useState<string>('')
    const [editTagsModalIsOpen, setEditTagsMofalIsOpen] = useState(false)
    const filteredNotes = useMemo(() => {
        return notes.filter(note => {
            return (
                (title === '' ||
                    note.title.toLowerCase().includes(title.toLowerCase())) &&
                (selectedTags.length === 0 ||
                    selectedTags.every(tag =>
                        note.tags.some(noteTag => noteTag.id === tag.id)
                    ))
            )
        })
    }, [title, selectedTags, notes])

    return (
        <>
            <Row className="items-center mb-4">
                <Col><h1>Notes</h1> </Col>
                <Col xs="auto">
                    <Stack gap={2} direction="horizontal">
                        <Link to="/new">
                            <Button variant="primary">Create</Button>
                        </Link>
                        <Button onClick={() => setEditTagsMofalIsOpen(true)} variant="outline-secondary">Edit Tags</Button>
                    </Stack>
                </Col>
            </Row>
            <Form>
                <Row className="mb-4">
                    <Col>
                        <Form.Group controlId="title">
                            <Form.Label>Title</Form.Label>
                            <Form.Control type="text" value={title} onChange={e => setTitle(e.target.value)} />
                        </Form.Group>
                    </Col>
                    <Col>
                        <Form.Group controlId="tags">
                            <Form.Label>Tags</Form.Label>
                            <ReactSelect

                                value={selectedTags.map(tag => {
                                    return { label: tag.label, value: tag.id }
                                })}
                                options={availableTags.map(tag => {
                                    return { label: tag.label, value: tag.id }
                                })}
                                onChange={tags => {
                                    setSelectedTags(tags.map(tag => {
                                        return { label: tag.label, id: tag.value }
                                    }))
                                }}
                                isMulti
                            />
                        </Form.Group>
                    </Col>
                </Row>
            </Form>
            <Row xs={1} sm={2} lg={3} xl={4} className="g-3">
                {filteredNotes.map(note => (
                    <Col key={note.id}>
                        <NoteCard id={note.id} title={note.title} tags={note.tags} />
                    </Col>
                ))}
            </Row>
            <EditTagsModal updateTag={updateTag} deleteTag={deleteTag} show={editTagsModalIsOpen} handleClose={() => setEditTagsMofalIsOpen(false)} availableTags={availableTags}/>
        </>
    )
}

const EditTagsModal = ({availableTags, handleClose, show, deleteTag, updateTag}: EditTagsModalProps) => {
    return <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
            <Modal.Title>Edit tags</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <Form>
                <Stack gap={2}>
                    {availableTags.map(tag => (
                        <Row key={tag.id}>
                            <Col>
                                <Form.Control typeof="text" value={tag.label} onChange={e => updateTag(tag.id, e.target.value)} />
                            </Col>
                            <Col xs="auto">
                                <Button onClick={() => deleteTag(tag.id)} variant="outline-danger">&times;</Button>
                            </Col>
                        </Row>
                    ))}
                </Stack>
            </Form>
        </Modal.Body>
    </Modal>
}

const NoteCard = ({ id, title, tags }: SimplifiedNote) => {
    return <Card as={Link} to={`/${id}`} className={`h-100 text-reset text-decoration-none ${styles.card}`} >
        <Card.Body>
            <Stack gap={2} className="items-center justify-center h-100">
                <span className="fs-5">{title}</span>
                {tags.length > 0 && (
                    <Stack gap={1} direction="horizontal" className="justify-center flex flex-wrap ">
                        {tags.map(tag => (
                            <Badge className="truncate" key={tag.id}>{tag.label}</Badge>
                        ))}
                    </Stack>
                )}
            </Stack>
        </Card.Body>
    </Card>
}


export default NoteList