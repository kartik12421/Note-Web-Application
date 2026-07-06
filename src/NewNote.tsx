import { NoteData, Tag } from "./App"
import { NoteForm } from "./NoteForm"

type NewNoteProps = {
  onSubmit: (data: NoteData) => void
  onAddTag: (tag: Tag) => void
  availableTags: Tag[]
}

export function NewNote({ onSubmit, onAddTag, availableTags }: NewNoteProps) {
  return (
    <>
      <div className="page-hero">
        <span className="eyebrow">Create</span>
        <h1 className="display-title">New Note</h1>
        <p className="section-copy mb-0">
          Start with a title, add tags if you want, and keep the body focused.
        </p>
      </div>
      <NoteForm
        onSubmit={onSubmit}
        onAddTag={onAddTag}
        availableTags={availableTags}
      />
    </>
  )
}
