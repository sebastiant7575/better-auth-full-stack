import { gql } from "urql";

export const NotesQuery = gql`
  query Notes {
    notes(orderBy: CREATED_AT_DESC) {
      nodes {
        id
        title
        content
        createdAt
      }
    }
  }
`;

export const CreateNoteMutation = gql`
  mutation CreateNote($title: String!, $content: String!) {
    createNote(input: { note: { title: $title, content: $content } }) {
      note {
        id
        title
        content
        createdAt
      }
    }
  }
`;

export const DeleteNoteMutation = gql`
  mutation DeleteNote($id: ID!) {
    deleteNoteById(input: { id: $id }) {
      deletedNoteId
    }
  }
`;
