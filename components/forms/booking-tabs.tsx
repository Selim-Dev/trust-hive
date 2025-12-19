"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Calendar, Clock, CheckCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export interface BookingTabsProps {
  defaultTab?: "call" | "meeting";
  className?: string;
}

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
];

export function BookingTabs({ defaultTab = "call", className }: BookingTabsProps) {
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [callSubmitted, setCallSubmitted] = useState(false);
  const [meetingSubmitted, setMeetingSubmitted] = useState(false);

  const handleCallSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCallSubmitted(true);
  };

  const handleMeetingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTime) {
      setMeetingSubmitted(true);
    }
  };

  return (
    <Tabs defaultValue={defaultTab} className={cn("w-full", className)}>
      {/* Tab triggers with min 44px touch targets (Requirements 15.2) */}
      <TabsList className="grid w-full grid-cols-2 h-auto">
        <TabsTrigger value="call" className="gap-2 min-h-[44px] py-3">
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">Book a</span> Call
        </TabsTrigger>
        <TabsTrigger value="meeting" className="gap-2 min-h-[44px] py-3">
          <Calendar className="h-4 w-4" />
          <span className="hidden sm:inline">Book a</span> Meeting
        </TabsTrigger>
      </TabsList>

      {/* Book a Call Tab */}
      <TabsContent value="call" className="mt-6">
        {callSubmitted ? (
          <SuccessMessage
            title="Call Request Received!"
            message="We'll call you within 24 hours to discuss your project."
            onReset={() => setCallSubmitted(false)}
          />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold">Request a Callback</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Leave your details and we&apos;ll call you back within 24 hours.
              </p>
            </div>

            <form onSubmit={handleCallSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="call-name" className="text-sm font-medium">
                    Name
                  </label>
                  <Input
                    id="call-name"
                    name="name"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="call-phone" className="text-sm font-medium">
                    Phone Number
                  </label>
                  <Input
                    id="call-phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="call-email" className="text-sm font-medium">
                  Email
                </label>
                <Input
                  id="call-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="call-notes" className="text-sm font-medium">
                  Brief Description (Optional)
                </label>
                <Textarea
                  id="call-notes"
                  name="notes"
                  placeholder="Tell us briefly about your project..."
                  rows={3}
                />
              </div>

              <Button type="submit" className="w-full">
                Request Callback
              </Button>
            </form>
          </motion.div>
        )}
      </TabsContent>

      {/* Book a Meeting Tab */}
      <TabsContent value="meeting" className="mt-6">
        {meetingSubmitted ? (
          <SuccessMessage
            title="Meeting Scheduled!"
            message={`Your meeting is confirmed for ${selectedTime}. Check your email for details.`}
            onReset={() => {
              setMeetingSubmitted(false);
              setSelectedTime(null);
            }}
          />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold">Schedule a Meeting</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Pick a time that works for you. All times are in your local timezone.
              </p>
            </div>

            <form onSubmit={handleMeetingSubmit} className="space-y-6">
              {/* Calendar Placeholder - min 44x44px touch targets (Requirements 15.2) */}
              <div className="p-4 sm:p-6 border rounded-lg bg-muted/30">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="font-medium">Select a Date</span>
                </div>
                <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center text-sm">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                    <div key={day} className="font-medium text-muted-foreground py-2 text-xs sm:text-sm">
                      {day}
                    </div>
                  ))}
                  {Array.from({ length: 28 }, (_, i) => i + 1).map((date) => (
                    <button
                      key={date}
                      type="button"
                      className={cn(
                        "min-h-[44px] min-w-[44px] p-1 sm:p-2 rounded-md hover:bg-primary/10 transition-colors flex items-center justify-center",
                        date === 15 && "bg-primary text-primary-foreground hover:bg-primary",
                        [6, 7, 13, 14, 20, 21, 27, 28].includes(date) && "text-muted-foreground/50"
                      )}
                      disabled={[6, 7, 13, 14, 20, 21, 27, 28].includes(date)}
                    >
                      {date}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slots - min 44px touch targets (Requirements 15.2) */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="font-medium">Select a Time</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={cn(
                        "min-h-[44px] py-3 px-4 rounded-lg border text-sm font-medium transition-colors",
                        selectedTime === time
                          ? "bg-primary text-primary-foreground border-primary"
                          : "hover:border-primary hover:bg-primary/5"
                      )}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="meeting-name" className="text-sm font-medium">
                    Name
                  </label>
                  <Input
                    id="meeting-name"
                    name="name"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="meeting-email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input
                    id="meeting-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={!selectedTime}
              >
                Confirm Meeting
              </Button>
            </form>
          </motion.div>
        )}
      </TabsContent>
    </Tabs>
  );
}

// Success Message Component
function SuccessMessage({
  title,
  message,
  onReset,
}: {
  title: string;
  message: string;
  onReset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center p-8 text-center bg-muted/30 rounded-xl border"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10 mb-4">
        <CheckCircle className="h-8 w-8 text-success" />
      </div>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-muted-foreground">{message}</p>
      <Button variant="outline" className="mt-6" onClick={onReset}>
        Book Another
      </Button>
    </motion.div>
  );
}
