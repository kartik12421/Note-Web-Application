import { FormEvent, useRef, useState } from "react"
import { Button, Col, Form, Row, Stack } from "react-bootstrap"
import { Link, useNavigate } from "react-router-dom"
import CreatableReactSelect from "react-select/creatable"
import { NoteData, Tag } from "./App"
import { v4 as uuidV4 } from "uuid"
import { selectStyles } from "./selectStyles"

type NoteFormProps = {
  onSubmit: (data: NoteData) => void
  onAddTag: (tag: Tag) => void
  availableTags: Tag[]
} & Partial<NoteData>

export function NoteForm({
  onSubmit,
  onAddTag,
  availableTags,
  title = "",
  markdown = "",
  tags = [],
}: NoteFormProps) {
  const titleRef = useRef<HTMLInputElement>(null)
  const markdownRef = useRef<HTMLTextAreaElement>(null)
  const [selectedTags, setSelectedTags] = useState<Tag[]>(tags)
  const navigate = useNavigate()

  function handleSubmit(e: FormEvent) {
    e.preventDefault()

    onSubmit({
      title: titleRef.current!.value,
      markdown: markdownRef.current!.value,
      tags: selectedTags,
    })

    navigate("..")
  }

  return (
    <div className="surface-panel form-card">
      <Form onSubmit={handleSubmit}>
        <Stack gap={4}>
          <Row className="g-4">
            <Col md={6}>
              <Form.Group controlId="title">
                <Form.Label>Title</Form.Label>
                <Form.Control
                  ref={titleRef}
                  required
                  defaultValue={title}
                  placeholder="Give your note a clear title"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="tags">
                <Form.Label>Tags</Form.Label>
                <CreatableReactSelect
                  onCreateOption={label => {
                    const newTag = { id: uuidV4(), label }
                    onAddTag(newTag)
                    setSelectedTags(prev => [...prev, newTag])
                  }}
                  value={selectedTags.map(tag => {
                    return { label: tag.label, value: tag.id }
                  })}
                  options={availableTags.map(tag => {
                    return { label: tag.label, value: tag.id }
                  })}
                  onChange={tags => {
                    setSelectedTags(
                      tags.map(tag => {
                        return { label: tag.label, id: tag.value }
                      })
                    )
                  }}
                  isMulti
                  placeholder="Add or create tags"
                  styles={selectStyles}
                />
              </Form.Group>
            </Col>
          </Row>
          <Form.Group controlId="markdown">
            <Form.Label>Body</Form.Label>
            <Form.Control
              defaultValue={markdown}
              required
              as="textarea"
              ref={markdownRef}
              rows={15}
              placeholder="Write your note here..."
            />
          </Form.Group>
          <Stack direction="horizontal" gap={2} className="justify-content-end flex-wrap">
            <Button type="submit" className="app-btn app-btn-primary">
              Save Note
            </Button>
            <Link to="..">
              <Button type="button" className="app-btn app-btn-ghost">
                Cancel
              </Button>
            </Link>
          </Stack>
        </Stack>
      </Form>
    </div>
  )
}
