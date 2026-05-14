import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

import { Bookmark, CalendarDays, Eye, Flame, Share2 } from "lucide-react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const {
    id,
    title,
    author,
    image_url,
    details,
    rating,
    total_view,
    tags,
    others,
  } = news || {};

  const publishedDate = author?.published_date
    ? new Date(author.published_date).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Unknown date";

  const ratingValue = Math.round(rating?.number || 0);

  return (
    <Card className="group overflow-hidden border bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Header */}
      <CardHeader className="flex flex-row items-center justify-between border-b px-5 py-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={author?.img} alt={author?.name || "author"} />
            <AvatarFallback>
              {author?.name?.slice(0, 2)?.toUpperCase() || "AU"}
            </AvatarFallback>
          </Avatar>

          <div>
            <p className="text-sm font-semibold leading-none">
              {author?.name || "Unknown Author"}
            </p>

            <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <CalendarDays className="h-3.5 w-3.5" />
              {publishedDate}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button className="rounded-full p-2 transition hover:bg-muted">
            <Bookmark className="h-4 w-4" />
          </button>

          <button className="rounded-full p-2 transition hover:bg-muted">
            <Share2 className="h-4 w-4" />
          </button>
        </div>
      </CardHeader>

      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={image_url}
          alt={title}
          className="h-[240px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {others?.is_trending && (
            <Badge className="bg-red-500 text-white hover:bg-red-600">
              <Flame className="mr-1 h-3 w-3" />
              Trending
            </Badge>
          )}

          {others?.is_today_pick && (
            <Badge variant="secondary">Today's Pick</Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <CardContent className="space-y-4 p-5">
        <h2 className="line-clamp-2 text-lg font-bold leading-snug">{title}</h2>

        <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
          {details}
        </p>

        {/* Read More */}
        <Link
          to={`/news-details/${id}`}
          onClick={() => {
            sessionStorage.setItem("newsScrollPosition", window.scrollY);
          }}
          className="inline-flex items-center text-sm font-semibold text-primary transition hover:underline"
        >
          Read More →
        </Link>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags?.map((tag, idx) => (
            <Badge key={idx} variant="outline" className="rounded-full text-xs">
              #{tag}
            </Badge>
          ))}
        </div>
      </CardContent>

      {/* Footer */}
      <CardFooter className="flex items-center justify-between border-t px-5 py-4">
        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center text-yellow-500">
            {Array.from({ length: ratingValue }).map((_, i) => (
              <FaStar key={i} className="h-4 w-4" />
            ))}
          </div>

          <span className="text-sm text-muted-foreground">
            {rating?.number?.toFixed(1) || "0.0"}
          </span>
        </div>

        {/* Views */}
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Eye className="h-4 w-4" />
          {total_view?.toLocaleString() || 0}
        </div>
      </CardFooter>
    </Card>
  );
};

export default NewsCard;
