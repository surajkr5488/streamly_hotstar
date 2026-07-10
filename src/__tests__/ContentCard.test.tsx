import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { ContentCard } from "@/components/ContentCard";
import { ThemeProvider } from "@/theme/ThemeContext";
import { ContentItem } from "@/types/content";

const mockItem: ContentItem = {
  id: "test-1",
  title: "Test Title",
  kind: "movie",
  posterUrl: "https://example.com/poster.jpg",
  backdropUrl: "https://example.com/backdrop.jpg",
  videoUrl: "https://example.com/video.mp4",
  synopsis: "A test synopsis.",
  releaseYear: 2026,
  durationMinutes: 100,
  rating: 8.2,
  maturity: "U/A 13+",
  genres: [],
  cast: [],
  isNew: true,
  isTrending: false,
  language: "English",
};

function renderWithTheme(ui: React.ReactElement) {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
}

describe("ContentCard", () => {
  it("renders the title and calls onPress with the item", () => {
    const onPress = jest.fn();
    const { getByText } = renderWithTheme(<ContentCard item={mockItem} onPress={onPress} />);

    fireEvent.press(getByText("Test Title"));
    expect(onPress).toHaveBeenCalledWith(mockItem);
  });

  it("shows a NEW badge when isNew is true", () => {
    const { getByText } = renderWithTheme(<ContentCard item={mockItem} onPress={jest.fn()} />);
    expect(getByText("NEW")).toBeTruthy();
  });
});
