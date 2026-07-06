import { Badge, Button, Col, Row, Stack } from "react-bootstrap"
import { Link, useNavigate } from "react-router-dom"
import { useNote } from "./NoteLayout"
import ReactMarkdown from "react-markdown"

type NoteProps = {
  onDelete: (id: string) => void
}

export function Note({ onDelete }: NoteProps) {
  const note = useNote()
  const navigate = useNavigate()

  return (
    <>
      <div className="note-detail">
        <span className="eyebrow">Note Preview</span>
        <Row className="align-items-center g-3">
          <Col>
            <h1 className="note-title">{note.title}</h1>
            {note.tags.length > 0 && (
              <Stack gap={2} direction="horizontal" className="flex-wrap">
                {note.tags.map(tag => (
                  <Badge className="text-truncate tag-badge" key={tag.id}>
                    {tag.label}
                  </Badge>
                ))}
              </Stack>
            )}
          </Col>
          <Col xs="auto">
            <Stack gap={2} direction="horizontal" className="flex-wrap">
              <Link to={`/${note.id}/edit`}>
                <Button className="app-btn app-btn-primary">Edit</Button>
              </Link>
              <Button
                onClick={() => {
                  onDelete(note.id)
                  navigate("/")
                }}
                className="app-btn app-btn-danger"
              >
                Delete
              </Button>
              <Link to="/">
                <Button className="app-btn app-btn-ghost">Back</Button>
              </Link>
            </Stack>
          </Col>
        </Row>
      </div>
      <div className="markdown-panel">
        <ReactMarkdown>{note.markdown}</ReactMarkdown>
      </div>
    </>
  )
}
