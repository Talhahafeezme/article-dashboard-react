import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ArticleTable from '../components/ArticleTable';

test('renders table rows for articles', () => {
  const articles = [
    { id: 1, title: 'A One', author_name: 'Admin', reading_time: 4 },
    { id: 2, title: 'B Two', author_name: 'Editor', reading_time: 6 },
  ];
  render(<ArticleTable articles={articles} onUpdateReadingTime={async () => ({ success: true })} />);
  expect(screen.getByText('A One')).toBeInTheDocument();
  expect(screen.getByText('B Two')).toBeInTheDocument();
  expect(screen.getByText('4')).toBeInTheDocument();
  expect(screen.getByText('6')).toBeInTheDocument();
});
