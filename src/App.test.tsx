import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

vi.mock('./utils/clipboard', () => ({
  copyToClipboard: vi.fn(() => Promise.resolve(true))
}));

describe('App Component', () => {
  it('renders the app with tabs and default recent tab', () => {
    render(<App />);
    
    const recentTab = screen.getByRole('button', { name: /⏰/i });
    expect(recentTab).toBeInTheDocument();
    
    const emptyMessage = screen.getByText('아직 사용한 이모티콘이 없어요');
    expect(emptyMessage).toBeInTheDocument();
  });

  it('switches between tabs when clicked', () => {
    render(<App />);
    
    const mammalTab = screen.getByRole('button', { name: /🐾/i });
    fireEvent.click(mammalTab);
    
    const emoticons = screen.getAllByRole('button');
    const emoticonButtons = emoticons.filter(btn => 
      btn.textContent && btn.textContent !== '⏰' && !btn.textContent.includes('🐾')
    );
    expect(emoticonButtons.length).toBeGreaterThan(0);
  });

  it('copies emoticon to clipboard and shows toast when clicked', async () => {
    render(<App />);
    
    const mammalTab = screen.getByRole('button', { name: /🐾/i });
    fireEvent.click(mammalTab);
    
    const firstEmoticon = screen.getByText('🐶');
    fireEvent.click(firstEmoticon);
    
    await waitFor(() => {
      const toast = screen.getByText('복사되었습니다! 📋');
      expect(toast).toBeInTheDocument();
    });
  });

  it('adds emoticon to recent when clicked from a category', async () => {
    render(<App />);
    
    const mammalTab = screen.getByRole('button', { name: /🐾/i });
    fireEvent.click(mammalTab);
    
    const dogEmoticon = screen.getByText('🐶');
    fireEvent.click(dogEmoticon);
    
    await waitFor(() => {
      const recentTab = screen.getByRole('button', { name: /⏰/i });
      fireEvent.click(recentTab);
      
      const recentDog = screen.getByText('🐶');
      expect(recentDog).toBeInTheDocument();
    });
  });
});