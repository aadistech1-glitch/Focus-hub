'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Music } from 'lucide-react';

interface MusicPlayerProps {
  playlistUrl: string;
  onSetPlaylist: (url: string) => void;
}

export default function MusicPlayer({ playlistUrl, onSetPlaylist }: MusicPlayerProps) {
  const [inputUrl, setInputUrl] = useState('');

  const handleSetUrl = () => {
    if (inputUrl) {
      onSetPlaylist(inputUrl);
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-medium font-headline">Focus Music</CardTitle>
        <Music className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <iframe
          key={playlistUrl}
          src={playlistUrl}
          width="100%"
          height="152"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          style={{ borderRadius: '12px' }}
        ></iframe>
      </CardContent>
      <CardFooter className="flex-col items-stretch space-y-2">
        <p className="text-xs text-muted-foreground">Enter a Spotify playlist URL:</p>
        <div className="flex gap-2">
          <Input 
            type="text" 
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            placeholder="https://open.spotify.com/playlist/..."
          />
          <Button onClick={handleSetUrl}>Set</Button>
        </div>
      </CardFooter>
    </Card>
  );
}
