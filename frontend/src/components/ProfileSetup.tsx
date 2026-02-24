import { useState } from 'react';
import { useSaveCallerUserProfile } from '../hooks/useQueries';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { User } from 'lucide-react';

const TEAMS = [
  'India', 'Australia', 'England', 'Pakistan', 'New Zealand',
  'South Africa', 'West Indies', 'Sri Lanka', 'Bangladesh', 'Afghanistan',
];

const AVATARS = ['🏏', '🏆', '⭐', '🦁', '🐯', '🦅', '🌟', '🔥'];

interface ProfileSetupProps {
  open: boolean;
}

export function ProfileSetup({ open }: ProfileSetupProps) {
  const [displayName, setDisplayName] = useState('');
  const [favoriteTeam, setFavoriteTeam] = useState('');
  const [avatar, setAvatar] = useState('🏏');
  const { mutate: saveProfile, isPending } = useSaveCallerUserProfile();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim() || !favoriteTeam) return;
    saveProfile({ displayName: displayName.trim(), favoriteTeam, avatar });
  };

  return (
    <Dialog open={open}>
      <DialogContent className="sm:max-w-md" onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <div>
              <DialogTitle className="font-display text-xl">Welcome to CrickVerse!</DialogTitle>
              <DialogDescription>Set up your profile to get started</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Avatar Selection */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Choose your avatar</Label>
            <div className="flex gap-2 flex-wrap">
              {AVATARS.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAvatar(a)}
                  className={`w-10 h-10 rounded-full text-xl flex items-center justify-center transition-all ${
                    avatar === a
                      ? 'bg-primary/20 ring-2 ring-primary scale-110'
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          {/* Display Name */}
          <div>
            <Label htmlFor="displayName" className="text-sm font-medium">Display Name</Label>
            <Input
              id="displayName"
              placeholder="Enter your name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="mt-1.5"
              required
            />
          </div>

          {/* Favorite Team */}
          <div>
            <Label className="text-sm font-medium">Favorite Team</Label>
            <Select value={favoriteTeam} onValueChange={setFavoriteTeam} required>
              <SelectTrigger className="mt-1.5">
                <SelectValue placeholder="Select your team" />
              </SelectTrigger>
              <SelectContent>
                {TEAMS.map((team) => (
                  <SelectItem key={team} value={team}>{team}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isPending || !displayName.trim() || !favoriteTeam}
          >
            {isPending ? 'Saving...' : 'Get Started 🏏'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
