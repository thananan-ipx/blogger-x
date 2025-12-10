
import { useState, useEffect, useRef } from 'react';
import { Plus, Edit, Trash2, UploadCloud } from 'lucide-react';
import { CalendarEvent } from "@/types/events";
import { format, parseISO } from 'date-fns';
import { supabase } from '@/integrations/supabase/client';
import AdminLayout from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useCategories } from "@/hooks/useCategories";

const AdminEvents = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentEvent, setCurrentEvent] = useState<CalendarEvent | null>(null);
  const [allEvents, setAllEvents] = useState<CalendarEvent[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Category
  const { data: categories, isLoading: catLoading, error: catError } = useCategories();

  // File upload
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const initialEventState: Omit<CalendarEvent, "id" | "created_at" | "updated_at"> = {
    title: "",
    description: "",
    start_time: new Date().toISOString(),
    end_time: new Date().toISOString(),
    location: "",
    category: "",
    color: "#E5DEFF",
    image_url: null
  };

  // Fetch events from Supabase
  const fetchEvents = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('start_time', { ascending: true });

      if (error) {
        console.error('Error fetching events:', error);
        toast.error('Failed to fetch events');
        return;
      }

      setAllEvents(data || []);
    } catch (error) {
      console.error('Error fetching events:', error);
      toast.error('Failed to fetch events');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleNewEvent = () => {
    setCurrentEvent({ ...initialEventState, id: crypto.randomUUID() });
    setImageFile(null);
    setIsDialogOpen(true);
  };

  const handleEditEvent = (event: CalendarEvent) => {
    setCurrentEvent({ ...event });
    setImageFile(null);
    setIsDialogOpen(true);
  };

  const handleDeleteEvent = async (eventId: string) => {
    try {
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', eventId);

      if (error) {
        console.error('Error deleting event:', error);
        toast.error('Failed to delete event');
        return;
      }

      setAllEvents(allEvents.filter(event => event.id !== eventId));
      toast.success("Event deleted successfully");
    } catch (error) {
      console.error('Error deleting event:', error);
      toast.error('Failed to delete event');
    }
  };

  // Handle file upload to Supabase Storage
  const uploadImageFile = async (): Promise<string | null> => {
    if (!imageFile) return currentEvent?.image_url || null;
    
    console.log('Starting image upload...');
    setIsUploadingImage(true);

    try {
      // file path: events/{eventId}/{filename}
      const fileExt = imageFile.name.split('.').pop();
      const filePath = `events/${currentEvent?.id || crypto.randomUUID()}/${Date.now()}.${fileExt}`;

      console.log('Uploading to path:', filePath);

      const { data, error } = await supabase.storage
        .from('event-images')
        .upload(filePath, imageFile);

      if (error) {
        console.error('Storage upload error:', error);
        toast.error('Image upload failed: ' + error.message);
        return null;
      }

      console.log('Upload successful:', data);

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('event-images')
        .getPublicUrl(filePath);

      console.log('Public URL:', urlData?.publicUrl);
      return urlData?.publicUrl || null;
    } catch (error) {
      console.error('Image upload error:', error);
      toast.error('Image upload failed');
      return null;
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentEvent) return;

    console.log('Saving event:', currentEvent);

    // Validation
    if (!currentEvent.title.trim()) {
      toast.error('Event title is required');
      return;
    }

    if (!currentEvent.category) {
      toast.error('Please select a category');
      return;
    }

    if (!currentEvent.start_time || !currentEvent.end_time) {
      toast.error('Please set start and end times');
      return;
    }

    setIsSubmitting(true);
    try {
      let imageUrlToSave = currentEvent.image_url || null;
      if (imageFile) {
        imageUrlToSave = await uploadImageFile();
        if (imageFile && !imageUrlToSave) {
          // Upload failed, don't proceed
          setIsSubmitting(false);
          return;
        }
      }

      const isExistingEvent = allEvents.some(event => event.id === currentEvent.id);
      
      // Prepare event data for database
      const eventData = {
        title: currentEvent.title.trim(),
        description: currentEvent.description?.trim() || null,
        start_time: currentEvent.start_time,
        end_time: currentEvent.end_time,
        location: currentEvent.location.trim() || '', // Ensure empty string instead of null
        category: currentEvent.category,
        color: currentEvent.color || '#E5DEFF',
        image_url: imageUrlToSave
      };

      console.log('Event data to save:', eventData);

      if (isExistingEvent) {
        // Update existing event
        console.log('Updating existing event with id:', currentEvent.id);
        const { error } = await supabase
          .from('events')
          .update(eventData)
          .eq('id', currentEvent.id);

        if (error) {
          console.error('Error updating event:', error);
          toast.error('Failed to update event: ' + error.message);
          return;
        }

        setAllEvents(allEvents.map(event =>
          event.id === currentEvent.id ? { ...currentEvent, image_url: imageUrlToSave } : event
        ));
        toast.success("Event updated successfully");
      } else {
        // Create new event
        console.log('Creating new event...');
        const { data, error } = await supabase
          .from('events')
          .insert([eventData])
          .select()
          .single();

        if (error) {
          console.error('Error creating event:', error);
          toast.error('Failed to create event: ' + error.message);
          return;
        }

        console.log('Event created successfully:', data);
        setAllEvents([...allEvents, data]);
        toast.success("Event created successfully");
      }

      setIsDialogOpen(false);
      setCurrentEvent(null);
      setImageFile(null);
    } catch (error) {
      console.error('Unexpected error saving event:', error);
      toast.error('Failed to save event: ' + (error as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredEvents = allEvents.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (event.description && event.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
    event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDateTime = (isoString: string) => {
    return format(parseISO(isoString), 'MMM dd, yyyy hh:mm a');
  };

  if (isLoading) {
    return (
      <AdminLayout title="Event Management">
        <div className="p-6">
          <div className="text-center">
            <p>Loading events...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Event Management">
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">Game Events</h1>
            <p className="text-muted-foreground">Manage gaming events and tournaments</p>
          </div>
          <Button className="gap-2" onClick={handleNewEvent}>
            <Plus size={18} />
            New Event
          </Button>
        </div>

        <div className="mb-6">
          <Input
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
        </div>

        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEvents.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    No events found
                  </TableCell>
                </TableRow>
              ) : (
                filteredEvents.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: event.color || '#E5DEFF' }}
                        />
                        {event.title}
                      </div>
                    </TableCell>
                    <TableCell>{formatDateTime(event.start_time)}</TableCell>
                    <TableCell>{event.location}</TableCell>
                    <TableCell>{event.category}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="icon" onClick={() => handleEditEvent(event)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={() => handleDeleteEvent(event.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {currentEvent && allEvents.some(event => event.id === currentEvent.id) ?
                "Edit Event" : "Create New Event"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveEvent}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Event Title *</Label>
                <Input
                  id="title"
                  value={currentEvent?.title || ""}
                  onChange={(e) => setCurrentEvent(curr => curr ? { ...curr, title: e.target.value } : null)}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  value={currentEvent?.description || ""}
                  onChange={(e) => setCurrentEvent(curr => curr ? { ...curr, description: e.target.value } : null)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="startTime">Start Time *</Label>
                  <Input
                    id="startTime"
                    type="datetime-local"
                    value={currentEvent?.start_time ? format(parseISO(currentEvent.start_time), "yyyy-MM-dd'T'HH:mm") : ""}
                    onChange={(e) => {
                      const date = new Date(e.target.value);
                      setCurrentEvent(curr => curr ? { ...curr, start_time: date.toISOString() } : null);
                    }}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="endTime">End Time *</Label>
                  <Input
                    id="endTime"
                    type="datetime-local"
                    value={currentEvent?.end_time ? format(parseISO(currentEvent.end_time), "yyyy-MM-dd'T'HH:mm") : ""}
                    onChange={(e) => {
                      const date = new Date(e.target.value);
                      setCurrentEvent(curr => curr ? { ...curr, end_time: date.toISOString() } : null);
                    }}
                    required
                  />
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={currentEvent?.location || ""}
                  onChange={(e) => setCurrentEvent(curr => curr ? { ...curr, location: e.target.value } : null)}
                  placeholder="Optional"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={currentEvent?.category || ""}
                    onValueChange={(value) => setCurrentEvent(curr => curr ? { ...curr, category: value } : null)}
                    required
                  >
                    <SelectTrigger id="category">
                      <SelectValue placeholder={catLoading ? "Loading..." : "Select category"} />
                    </SelectTrigger>
                    <SelectContent>
                      {catLoading && <SelectItem value="" disabled>Loading...</SelectItem>}
                      {catError && <SelectItem value="" disabled>Error loading categories</SelectItem>}
                      {categories && categories.length > 0 ? (
                        categories.map(cat =>
                          <SelectItem key={cat.slug} value={cat.name}>{cat.name}</SelectItem>
                        )
                      ) : (
                        !catLoading && <SelectItem value="" disabled>No categories available</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="color">Color</Label>
                  <Input
                    id="color"
                    type="color"
                    value={currentEvent?.color || "#E5DEFF"}
                    onChange={(e) => setCurrentEvent(curr => curr ? { ...curr, color: e.target.value } : null)}
                  />
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="imageUpload">Event Image</Label>
                <div className="flex items-center gap-4">
                  <Input
                    id="imageUpload"
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={e => setImageFile(e.target.files && e.target.files[0] ? e.target.files[0] : null)}
                  />
                  {isUploadingImage && <span className="text-sm text-muted-foreground">Uploading...</span>}
                  {currentEvent?.image_url && !imageFile && (
                    <a href={currentEvent.image_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                      <UploadCloud className="inline w-5 h-5" /> View
                    </a>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">
                  If you select a new image, it will replace the current one.
                </span>
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting || isUploadingImage}>
                {isSubmitting ? 'Saving...' : 'Save Event'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};

export default AdminEvents;
