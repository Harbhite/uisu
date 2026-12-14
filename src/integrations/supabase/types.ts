export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      academic_calendar: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          end_date: string | null
          event_date: string
          event_type: string
          id: string
          is_important: boolean | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          end_date?: string | null
          event_date: string
          event_type?: string
          id?: string
          is_important?: boolean | null
          title: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          end_date?: string | null
          event_date?: string
          event_type?: string
          id?: string
          is_important?: boolean | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      academic_resources: {
        Row: {
          created_at: string | null
          created_by: string | null
          download_count: number | null
          file_size: string | null
          file_url: string | null
          id: string
          name: string
          owner: string | null
          parent_id: string | null
          resource_type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          download_count?: number | null
          file_size?: string | null
          file_url?: string | null
          id?: string
          name: string
          owner?: string | null
          parent_id?: string | null
          resource_type?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          download_count?: number | null
          file_size?: string | null
          file_url?: string | null
          id?: string
          name?: string
          owner?: string | null
          parent_id?: string | null
          resource_type?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "academic_resources_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "academic_resources"
            referencedColumns: ["id"]
          },
        ]
      }
      administrations: {
        Row: {
          alias: string | null
          created_at: string | null
          id: string
          motto: string | null
          notable_events: string | null
          president: string
          session: string
          status: string | null
          team: Json | null
        }
        ComputedFields: never
        Insert: {
          alias?: string | null
          created_at?: string | null
          id?: string
          motto?: string | null
          notable_events?: string | null
          president: string
          session: string
          status?: string | null
          team?: Json | null
        }
        Update: {
          alias?: string | null
          created_at?: string | null
          id?: string
          motto?: string | null
          notable_events?: string | null
          president?: string
          session?: string
          status?: string | null
          team?: Json | null
        }
        Relationships: []
      }
      announcements: {
        Row: {
          content: string
          created_at: string | null
          created_by: string | null
          expires_at: string | null
          id: string
          is_active: boolean | null
          priority: string | null
          scheduled_at: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          created_by?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          priority?: string | null
          scheduled_at?: string | null
          title: string
        }
        Update: {
          content?: string
          created_at?: string | null
          created_by?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          priority?: string | null
          scheduled_at?: string | null
          title?: string
        }
        Relationships: []
      }
      anonymous_feedback: {
        Row: {
          category: string
          created_at: string
          id: string
          message: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          id?: string
          message: string
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          message?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          id: string
          new_data: Json | null
          old_data: Json | null
          record_id: string | null
          table_name: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string | null
          table_name: string
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string | null
          table_name?: string
          user_id?: string | null
        }
        Relationships: []
      }
      budget_entries: {
        Row: {
          amount: number
          category: string
          created_at: string | null
          description: string | null
          entry_date: string
          entry_type: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category?: string
          created_at?: string | null
          description?: string | null
          entry_date?: string
          entry_type?: string
          id?: string
          user_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string | null
          description?: string | null
          entry_date?: string
          entry_type?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      chain_config: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      clubs: {
        Row: {
          acronym: string | null
          activities: string[] | null
          category: string
          color: string | null
          created_at: string | null
          description: string | null
          email: string | null
          founded: string | null
          header_image_url: string | null
          icon_name: string | null
          id: string
          image_url: string | null
          meeting_location: string | null
          meeting_schedule: string | null
          motto: string | null
          name: string
          president: string | null
          social_links: Json | null
          updated_at: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          acronym?: string | null
          activities?: string[] | null
          category: string
          color?: string | null
          created_at?: string | null
          description?: string | null
          email?: string | null
          founded?: string | null
          header_image_url?: string | null
          icon_name?: string | null
          id?: string
          image_url?: string | null
          meeting_location?: string | null
          meeting_schedule?: string | null
          motto?: string | null
          name: string
          president?: string | null
          social_links?: Json | null
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          acronym?: string | null
          activities?: string[] | null
          category?: string
          color?: string | null
          created_at?: string | null
          description?: string | null
          email?: string | null
          founded?: string | null
          header_image_url?: string | null
          icon_name?: string | null
          id?: string
          image_url?: string | null
          meeting_location?: string | null
          meeting_schedule?: string | null
          motto?: string | null
          name?: string
          president?: string | null
          social_links?: Json | null
          updated_at?: string | null
          website?: string | null
        }
        Relationships: []
      }
      committees: {
        Row: {
          chairperson: string | null
          created_at: string
          description: string | null
          icon_name: string | null
          id: string
          is_active: boolean | null
          mandate: string[] | null
          meeting_schedule: string | null
          members: string[] | null
          secretary: string | null
          slug: string
          title: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chairperson?: string | null
          created_at?: string
          description?: string | null
          icon_name?: string | null
          id?: string
          is_active?: boolean | null
          mandate?: string[] | null
          meeting_schedule?: string | null
          members?: string[] | null
          secretary?: string | null
          slug: string
          title: string
          type: string
          updated_at?: string
        }
        Update: {
          chairperson?: string | null
          created_at?: string
          description?: string | null
          icon_name?: string | null
          id?: string
          is_active?: boolean | null
          mandate?: string[] | null
          meeting_schedule?: string | null
          members?: string[] | null
          secretary?: string | null
          slug?: string
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      complaint_comments: {
        Row: {
          complaint_id: string
          content: string
          created_at: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          complaint_id: string
          content: string
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          complaint_id?: string
          content?: string
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "complaint_comments_complaint_id_fkey"
            columns: ["complaint_id"]
            isOneToOne: false
            referencedRelation: "complaints"
            referencedColumns: ["id"]
          },
        ]
      }
      complaint_upvotes: {
        Row: {
          complaint_id: string
          created_at: string | null
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          complaint_id: string
          created_at?: string | null
          id?: string
          user_id: string
        }
        Update: {
          complaint_id?: string
          created_at?: string | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "complaint_upvotes_complaint_id_fkey"
            columns: ["complaint_id"]
            isOneToOne: false
            referencedRelation: "complaints"
            referencedColumns: ["id"]
          },
        ]
      }
      complaints: {
        Row: {
          assigned_to: string | null
          category: string
          created_at: string | null
          description: string
          id: string
          is_anonymous: boolean | null
          priority: string | null
          resolution: string | null
          status: string
          title: string
          updated_at: string | null
          upvotes: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          category?: string
          created_at?: string | null
          description: string
          id?: string
          is_anonymous?: boolean | null
          priority?: string | null
          resolution?: string | null
          status?: string
          title: string
          updated_at?: string | null
          upvotes?: number | null
          user_id: string
        }
        Update: {
          assigned_to?: string | null
          category?: string
          created_at?: string | null
          description?: string
          id?: string
          is_anonymous?: boolean | null
          priority?: string | null
          resolution?: string | null
          status?: string
          title?: string
          updated_at?: string | null
          upvotes?: number | null
          user_id?: string
        }
        Relationships: []
      }
      confession_reactions: {
        Row: {
          confession_id: string
          created_at: string | null
          id: string
          reaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          confession_id: string
          created_at?: string | null
          id?: string
          reaction_type?: string
          user_id: string
        }
        Update: {
          confession_id?: string
          created_at?: string | null
          id?: string
          reaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "confession_reactions_confession_id_fkey"
            columns: ["confession_id"]
            isOneToOne: false
            referencedRelation: "confessions"
            referencedColumns: ["id"]
          },
        ]
      }
      confessions: {
        Row: {
          content: string
          created_at: string | null
          id: string
          is_approved: boolean | null
          is_flagged: boolean | null
          parent_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          is_approved?: boolean | null
          is_flagged?: boolean | null
          parent_id?: string | null
          updated_at?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          is_approved?: boolean | null
          is_flagged?: boolean | null
          parent_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "confessions_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "confessions"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          is_read: boolean
          message: string
          name: string
          responded_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          is_read?: boolean
          message: string
          name: string
          responded_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          is_read?: boolean
          message?: string
          name?: string
          responded_at?: string | null
        }
        Relationships: []
      }
      cv_templates: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          download_count: number | null
          file_url: string | null
          format: string
          id: string
          is_active: boolean | null
          is_approved: boolean | null
          title: string
          updated_at: string | null
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          download_count?: number | null
          file_url?: string | null
          format: string
          id?: string
          is_active?: boolean | null
          is_approved?: boolean | null
          title: string
          updated_at?: string | null
          uploaded_by?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          download_count?: number | null
          file_url?: string | null
          format?: string
          id?: string
          is_active?: boolean | null
          is_approved?: boolean | null
          title?: string
          updated_at?: string | null
          uploaded_by?: string | null
        }
        Relationships: []
      }
      deck_members: {
        Row: {
          deck_id: string
          id: string
          joined_at: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          deck_id: string
          id?: string
          joined_at?: string
          role?: string
          user_id: string
        }
        Update: {
          deck_id?: string
          id?: string
          joined_at?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deck_members_deck_id_fkey"
            columns: ["deck_id"]
            isOneToOne: false
            referencedRelation: "flashcard_decks"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          created_at: string | null
          description: string | null
          doc_type: string
          file_size: string | null
          file_url: string | null
          id: string
          is_public: boolean | null
          share_token: string | null
          tags: string[] | null
          title: string
          updated_at: string | null
          uploaded_by: string | null
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          doc_type: string
          file_size?: string | null
          file_url?: string | null
          id?: string
          is_public?: boolean | null
          share_token?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
          uploaded_by?: string | null
          year: number
        }
        Update: {
          created_at?: string | null
          description?: string | null
          doc_type?: string
          file_size?: string | null
          file_url?: string | null
          id?: string
          is_public?: boolean | null
          share_token?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          uploaded_by?: string | null
          year?: number
        }
        Relationships: []
      }
      editorial_board: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string | null
          display_name: string
          id: string
          is_active: boolean | null
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          display_name: string
          id?: string
          is_active?: boolean | null
          role?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          display_name?: string
          id?: string
          is_active?: boolean | null
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      election_candidates: {
        Row: {
          created_at: string | null
          election_id: string
          id: string
          manifesto: string | null
          name: string
          photo_url: string | null
          position: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          election_id: string
          id?: string
          manifesto?: string | null
          name: string
          photo_url?: string | null
          position: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          election_id?: string
          id?: string
          manifesto?: string | null
          name?: string
          photo_url?: string | null
          position?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "election_candidates_election_id_fkey"
            columns: ["election_id"]
            isOneToOne: false
            referencedRelation: "elections"
            referencedColumns: ["id"]
          },
        ]
      }
      election_votes: {
        Row: {
          block_number: number | null
          candidate_id: string
          chain_id: number | null
          created_at: string | null
          election_id: string
          id: string
          position: string
          tx_hash: string | null
          user_id: string
          voter_hash: string | null
        }
        ComputedFields: never
        Insert: {
          block_number?: number | null
          candidate_id: string
          chain_id?: number | null
          created_at?: string | null
          election_id: string
          id?: string
          position: string
          tx_hash?: string | null
          user_id: string
          voter_hash?: string | null
        }
        Update: {
          block_number?: number | null
          candidate_id?: string
          chain_id?: number | null
          created_at?: string | null
          election_id?: string
          id?: string
          position?: string
          tx_hash?: string | null
          user_id?: string
          voter_hash?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "election_votes_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "election_candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "election_votes_election_id_fkey"
            columns: ["election_id"]
            isOneToOne: false
            referencedRelation: "elections"
            referencedColumns: ["id"]
          },
        ]
      }
      elections: {
        Row: {
          chain_block_number: number | null
          chain_deployed_at: string | null
          chain_election_key: string | null
          chain_id: number | null
          chain_tx_hash: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          ends_at: string | null
          id: string
          on_chain: boolean
          starts_at: string | null
          status: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          chain_block_number?: number | null
          chain_deployed_at?: string | null
          chain_election_key?: string | null
          chain_id?: number | null
          chain_tx_hash?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          ends_at?: string | null
          id?: string
          on_chain?: boolean
          starts_at?: string | null
          status?: string
          title: string
          updated_at?: string | null
        }
        Update: {
          chain_block_number?: number | null
          chain_deployed_at?: string | null
          chain_election_key?: string | null
          chain_id?: number | null
          chain_tx_hash?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          ends_at?: string | null
          id?: string
          on_chain?: boolean
          starts_at?: string | null
          status?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      email_tracking: {
        Row: {
          ab_variant: string | null
          campaign_id: string | null
          created_at: string
          event_type: string
          id: string
          ip_address: string | null
          link_url: string | null
          subscriber_email: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          ab_variant?: string | null
          campaign_id?: string | null
          created_at?: string
          event_type: string
          id?: string
          ip_address?: string | null
          link_url?: string | null
          subscriber_email: string
          user_agent?: string | null
        }
        Update: {
          ab_variant?: string | null
          campaign_id?: string | null
          created_at?: string
          event_type?: string
          id?: string
          ip_address?: string | null
          link_url?: string | null
          subscriber_email?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_tracking_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "newsletter_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      error_logs: {
        Row: {
          created_at: string
          id: string
          message: string
          metadata: Json | null
          route: string | null
          stack: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          metadata?: Json | null
          route?: string | null
          stack?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          metadata?: Json | null
          route?: string | null
          stack?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      essay_checks: {
        Row: {
          created_at: string
          criteria: NonNullable<Json>
          essay_text: string
          feedback: NonNullable<Json>
          id: string
          overall_score: number | null
          title: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          criteria?: NonNullable<Json>
          essay_text: string
          feedback?: NonNullable<Json>
          id?: string
          overall_score?: number | null
          title?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          criteria?: NonNullable<Json>
          essay_text?: string
          feedback?: NonNullable<Json>
          id?: string
          overall_score?: number | null
          title?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      event_checkins: {
        Row: {
          checked_in_at: string
          checked_in_by: string | null
          event_id: string
          id: string
          method: string | null
          rsvp_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          checked_in_at?: string
          checked_in_by?: string | null
          event_id: string
          id?: string
          method?: string | null
          rsvp_id: string
          user_id: string
        }
        Update: {
          checked_in_at?: string
          checked_in_by?: string | null
          event_id?: string
          id?: string
          method?: string | null
          rsvp_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_checkins_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_checkins_rsvp_id_fkey"
            columns: ["rsvp_id"]
            isOneToOne: false
            referencedRelation: "event_rsvps"
            referencedColumns: ["id"]
          },
        ]
      }
      event_rsvps: {
        Row: {
          created_at: string | null
          event_id: string
          id: string
          qr_token: string | null
          remind_1h: boolean | null
          remind_24h: boolean | null
          reminder_email: string | null
          status: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          event_id: string
          id?: string
          qr_token?: string | null
          remind_1h?: boolean | null
          remind_24h?: boolean | null
          reminder_email?: string | null
          status?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          event_id?: string
          id?: string
          qr_token?: string | null
          remind_1h?: boolean | null
          remind_24h?: boolean | null
          reminder_email?: string | null
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_rsvps_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          event_date: string
          event_time: string | null
          event_type: string
          id: string
          location: string | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          event_date: string
          event_time?: string | null
          event_type: string
          id?: string
          location?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          event_date?: string
          event_time?: string | null
          event_type?: string
          id?: string
          location?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      flashcard_decks: {
        Row: {
          cards: NonNullable<Json>
          created_at: string
          id: string
          invite_token: string | null
          is_shared: boolean
          last_reviewed_at: string | null
          sr_data: NonNullable<Json>
          title: string | null
          topic: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cards?: NonNullable<Json>
          created_at?: string
          id?: string
          invite_token?: string | null
          is_shared?: boolean
          last_reviewed_at?: string | null
          sr_data?: NonNullable<Json>
          title?: string | null
          topic: string
          user_id: string
        }
        Update: {
          cards?: NonNullable<Json>
          created_at?: string
          id?: string
          invite_token?: string | null
          is_shared?: boolean
          last_reviewed_at?: string | null
          sr_data?: NonNullable<Json>
          title?: string | null
          topic?: string
          user_id?: string
        }
        Relationships: []
      }
      form_fields: {
        Row: {
          conditions: Json | null
          created_at: string | null
          description: string | null
          field_type: string
          form_id: string
          id: string
          is_required: boolean | null
          label: string
          options: Json | null
          placeholder: string | null
          sort_order: number | null
          updated_at: string | null
          validation: Json | null
        }
        ComputedFields: never
        Insert: {
          conditions?: Json | null
          created_at?: string | null
          description?: string | null
          field_type?: string
          form_id: string
          id?: string
          is_required?: boolean | null
          label: string
          options?: Json | null
          placeholder?: string | null
          sort_order?: number | null
          updated_at?: string | null
          validation?: Json | null
        }
        Update: {
          conditions?: Json | null
          created_at?: string | null
          description?: string | null
          field_type?: string
          form_id?: string
          id?: string
          is_required?: boolean | null
          label?: string
          options?: Json | null
          placeholder?: string | null
          sort_order?: number | null
          updated_at?: string | null
          validation?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "form_fields_form_id_fkey"
            columns: ["form_id"]
            isOneToOne: false
            referencedRelation: "forms"
            referencedColumns: ["id"]
          },
        ]
      }
      form_responses: {
        Row: {
          data: NonNullable<Json>
          form_id: string
          id: string
          respondent_email: string | null
          respondent_id: string | null
          respondent_name: string | null
          submitted_at: string | null
        }
        ComputedFields: never
        Insert: {
          data?: NonNullable<Json>
          form_id: string
          id?: string
          respondent_email?: string | null
          respondent_id?: string | null
          respondent_name?: string | null
          submitted_at?: string | null
        }
        Update: {
          data?: NonNullable<Json>
          form_id?: string
          id?: string
          respondent_email?: string | null
          respondent_id?: string | null
          respondent_name?: string | null
          submitted_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "form_responses_form_id_fkey"
            columns: ["form_id"]
            isOneToOne: false
            referencedRelation: "forms"
            referencedColumns: ["id"]
          },
        ]
      }
      forms: {
        Row: {
          accent_color: string | null
          closed_at: string | null
          closes_at: string | null
          cover_image: string | null
          created_at: string | null
          created_by: string
          description: string | null
          form_type: string
          id: string
          max_responses: number | null
          notify_emails: string[] | null
          notify_on_submit: boolean | null
          opens_at: string | null
          response_count: number | null
          settings: Json | null
          share_token: string | null
          status: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          closed_at?: string | null
          closes_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          created_by: string
          description?: string | null
          form_type?: string
          id?: string
          max_responses?: number | null
          notify_emails?: string[] | null
          notify_on_submit?: boolean | null
          opens_at?: string | null
          response_count?: number | null
          settings?: Json | null
          share_token?: string | null
          status?: string
          title: string
          updated_at?: string | null
        }
        Update: {
          accent_color?: string | null
          closed_at?: string | null
          closes_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          created_by?: string
          description?: string | null
          form_type?: string
          id?: string
          max_responses?: number | null
          notify_emails?: string[] | null
          notify_on_submit?: boolean | null
          opens_at?: string | null
          response_count?: number | null
          settings?: Json | null
          share_token?: string | null
          status?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      gazette_articles: {
        Row: {
          article_type: string
          author_id: string | null
          author_name: string
          category: string
          content: NonNullable<Json>
          cover_image: string | null
          created_at: string | null
          id: string
          is_featured: boolean | null
          is_published: boolean | null
          issue_id: string | null
          published_at: string | null
          reading_time: number | null
          slug: string
          summary: string | null
          tags: string[] | null
          title: string
          updated_at: string | null
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          article_type?: string
          author_id?: string | null
          author_name: string
          category?: string
          content?: NonNullable<Json>
          cover_image?: string | null
          created_at?: string | null
          id?: string
          is_featured?: boolean | null
          is_published?: boolean | null
          issue_id?: string | null
          published_at?: string | null
          reading_time?: number | null
          slug: string
          summary?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
          view_count?: number | null
        }
        Update: {
          article_type?: string
          author_id?: string | null
          author_name?: string
          category?: string
          content?: NonNullable<Json>
          cover_image?: string | null
          created_at?: string | null
          id?: string
          is_featured?: boolean | null
          is_published?: boolean | null
          issue_id?: string | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string
          summary?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "gazette_articles_issue_id_fkey"
            columns: ["issue_id"]
            isOneToOne: false
            referencedRelation: "gazette_issues"
            referencedColumns: ["id"]
          },
        ]
      }
      gazette_bookmarks: {
        Row: {
          article_id: string
          created_at: string | null
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          created_at?: string | null
          id?: string
          user_id: string
        }
        Update: {
          article_id?: string
          created_at?: string | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gazette_bookmarks_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "gazette_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      gazette_comments: {
        Row: {
          article_id: string
          content: string
          created_at: string | null
          id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          content: string
          created_at?: string | null
          id?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          article_id?: string
          content?: string
          created_at?: string | null
          id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gazette_comments_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "gazette_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      gazette_issues: {
        Row: {
          cover_image: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          issue_number: number
          published_at: string | null
          status: string
          title: string
          updated_at: string | null
          volume_number: number
        }
        ComputedFields: never
        Insert: {
          cover_image?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          issue_number: number
          published_at?: string | null
          status?: string
          title: string
          updated_at?: string | null
          volume_number: number
        }
        Update: {
          cover_image?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          issue_number?: number
          published_at?: string | null
          status?: string
          title?: string
          updated_at?: string | null
          volume_number?: number
        }
        Relationships: []
      }
      gazette_reactions: {
        Row: {
          article_id: string
          created_at: string | null
          id: string
          reaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          created_at?: string | null
          id?: string
          reaction_type: string
          user_id: string
        }
        Update: {
          article_id?: string
          created_at?: string | null
          id?: string
          reaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gazette_reactions_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "gazette_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      gpa_records: {
        Row: {
          academic_year: string
          courses: NonNullable<Json>
          created_at: string | null
          gpa: number | null
          id: string
          semester: string
          total_units: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          academic_year: string
          courses?: NonNullable<Json>
          created_at?: string | null
          gpa?: number | null
          id?: string
          semester: string
          total_units?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          academic_year?: string
          courses?: NonNullable<Json>
          created_at?: string | null
          gpa?: number | null
          id?: string
          semester?: string
          total_units?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      hall_posts: {
        Row: {
          content: string
          created_at: string | null
          hall_id: string
          id: string
          likes_count: number | null
          post_type: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          hall_id: string
          id?: string
          likes_count?: number | null
          post_type?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          hall_id?: string
          id?: string
          likes_count?: number | null
          post_type?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hall_posts_hall_id_fkey"
            columns: ["hall_id"]
            isOneToOne: false
            referencedRelation: "halls"
            referencedColumns: ["id"]
          },
        ]
      }
      halls: {
        Row: {
          alias: string | null
          capacity: number | null
          color: string | null
          created_at: string | null
          description: string | null
          established_year: number | null
          gallery_images: string[] | null
          hall_type: string | null
          history: string | null
          id: string
          image_url: string | null
          leaders: Json | null
          lore: string | null
          motto: string | null
          name: string
          slug: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          alias?: string | null
          capacity?: number | null
          color?: string | null
          created_at?: string | null
          description?: string | null
          established_year?: number | null
          gallery_images?: string[] | null
          hall_type?: string | null
          history?: string | null
          id?: string
          image_url?: string | null
          leaders?: Json | null
          lore?: string | null
          motto?: string | null
          name: string
          slug: string
          updated_at?: string | null
        }
        Update: {
          alias?: string | null
          capacity?: number | null
          color?: string | null
          created_at?: string | null
          description?: string | null
          established_year?: number | null
          gallery_images?: string[] | null
          hall_type?: string | null
          history?: string | null
          id?: string
          image_url?: string | null
          leaders?: Json | null
          lore?: string | null
          motto?: string | null
          name?: string
          slug?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      ink_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          piece_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          piece_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          piece_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ink_comments_piece_id_fkey"
            columns: ["piece_id"]
            isOneToOne: false
            referencedRelation: "ink_pieces"
            referencedColumns: ["id"]
          },
        ]
      }
      ink_likes: {
        Row: {
          created_at: string | null
          id: string
          piece_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          piece_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          piece_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ink_likes_piece_id_fkey"
            columns: ["piece_id"]
            isOneToOne: false
            referencedRelation: "ink_pieces"
            referencedColumns: ["id"]
          },
        ]
      }
      ink_pieces: {
        Row: {
          author_name: string
          author_role: string | null
          content: NonNullable<Json>
          cover_image: string | null
          created_at: string | null
          id: string
          is_published: boolean | null
          poetry_layout: string | null
          scheduled_at: string | null
          summary: string | null
          tags: string[] | null
          title: string
          type: string
          updated_at: string | null
          user_id: string | null
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          author_name: string
          author_role?: string | null
          content?: NonNullable<Json>
          cover_image?: string | null
          created_at?: string | null
          id?: string
          is_published?: boolean | null
          poetry_layout?: string | null
          scheduled_at?: string | null
          summary?: string | null
          tags?: string[] | null
          title: string
          type: string
          updated_at?: string | null
          user_id?: string | null
          view_count?: number | null
        }
        Update: {
          author_name?: string
          author_role?: string | null
          content?: NonNullable<Json>
          cover_image?: string | null
          created_at?: string | null
          id?: string
          is_published?: boolean | null
          poetry_layout?: string | null
          scheduled_at?: string | null
          summary?: string | null
          tags?: string[] | null
          title?: string
          type?: string
          updated_at?: string | null
          user_id?: string | null
          view_count?: number | null
        }
        Relationships: []
      }
      ink_reactions: {
        Row: {
          created_at: string
          id: string
          piece_id: string
          reaction: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          piece_id: string
          reaction: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          piece_id?: string
          reaction?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ink_reactions_piece_id_fkey"
            columns: ["piece_id"]
            isOneToOne: false
            referencedRelation: "ink_pieces"
            referencedColumns: ["id"]
          },
        ]
      }
      job_listings: {
        Row: {
          application_url: string | null
          company: string
          created_at: string | null
          deadline: string | null
          description: string | null
          id: string
          industry: string
          is_active: boolean | null
          is_approved: boolean | null
          job_type: string
          location: string
          requirements: string[] | null
          salary: string | null
          submitted_by: string | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          application_url?: string | null
          company: string
          created_at?: string | null
          deadline?: string | null
          description?: string | null
          id?: string
          industry: string
          is_active?: boolean | null
          is_approved?: boolean | null
          job_type: string
          location: string
          requirements?: string[] | null
          salary?: string | null
          submitted_by?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          application_url?: string | null
          company?: string
          created_at?: string | null
          deadline?: string | null
          description?: string | null
          id?: string
          industry?: string
          is_active?: boolean | null
          is_approved?: boolean | null
          job_type?: string
          location?: string
          requirements?: string[] | null
          salary?: string | null
          submitted_by?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      leaders: {
        Row: {
          bio: string | null
          category: string
          constituency: string | null
          created_at: string | null
          email: string | null
          id: string
          image: string | null
          is_active: boolean | null
          level: string | null
          name: string
          role: string
          socials: Json | null
          sort_order: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          category: string
          constituency?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          image?: string | null
          is_active?: boolean | null
          level?: string | null
          name: string
          role: string
          socials?: Json | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          bio?: string | null
          category?: string
          constituency?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          image?: string | null
          is_active?: boolean | null
          level?: string | null
          name?: string
          role?: string
          socials?: Json | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      lost_found_claims: {
        Row: {
          claim_text: string
          claimant_id: string
          created_at: string
          found_item_id: string
          fraud_reasons: string | null
          fraud_score: number | null
          id: string
          status: string
          verification_questions: Json | null
        }
        ComputedFields: never
        Insert: {
          claim_text: string
          claimant_id: string
          created_at?: string
          found_item_id: string
          fraud_reasons?: string | null
          fraud_score?: number | null
          id?: string
          status?: string
          verification_questions?: Json | null
        }
        Update: {
          claim_text?: string
          claimant_id?: string
          created_at?: string
          found_item_id?: string
          fraud_reasons?: string | null
          fraud_score?: number | null
          id?: string
          status?: string
          verification_questions?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "lost_found_claims_found_item_id_fkey"
            columns: ["found_item_id"]
            isOneToOne: false
            referencedRelation: "lost_found_items"
            referencedColumns: ["id"]
          },
        ]
      }
      lost_found_items: {
        Row: {
          ai_attributes: Json | null
          ai_rewritten_description: string | null
          ai_summary: string | null
          ai_tags: string[] | null
          category: string
          contact_info: string | null
          created_at: string | null
          description: string | null
          id: string
          item_type: string
          location: string | null
          photos: string[] | null
          status: string
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_attributes?: Json | null
          ai_rewritten_description?: string | null
          ai_summary?: string | null
          ai_tags?: string[] | null
          category?: string
          contact_info?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          item_type?: string
          location?: string | null
          photos?: string[] | null
          status?: string
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          ai_attributes?: Json | null
          ai_rewritten_description?: string | null
          ai_summary?: string | null
          ai_tags?: string[] | null
          category?: string
          contact_info?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          item_type?: string
          location?: string | null
          photos?: string[] | null
          status?: string
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      lost_found_matches: {
        Row: {
          confidence: string
          created_at: string
          found_item_id: string
          id: string
          lost_item_id: string
          reason: string | null
          viewed_at: string | null
        }
        ComputedFields: never
        Insert: {
          confidence: string
          created_at?: string
          found_item_id: string
          id?: string
          lost_item_id: string
          reason?: string | null
          viewed_at?: string | null
        }
        Update: {
          confidence?: string
          created_at?: string
          found_item_id?: string
          id?: string
          lost_item_id?: string
          reason?: string | null
          viewed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lost_found_matches_found_item_id_fkey"
            columns: ["found_item_id"]
            isOneToOne: false
            referencedRelation: "lost_found_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lost_found_matches_lost_item_id_fkey"
            columns: ["lost_item_id"]
            isOneToOne: false
            referencedRelation: "lost_found_items"
            referencedColumns: ["id"]
          },
        ]
      }
      marketplace_listings: {
        Row: {
          category: string
          condition: string | null
          contact_info: string | null
          contact_method: string | null
          created_at: string | null
          description: string | null
          id: string
          photos: string[] | null
          price: number
          price_type: string
          status: string
          title: string
          updated_at: string | null
          user_id: string
          views_count: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          condition?: string | null
          contact_info?: string | null
          contact_method?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          photos?: string[] | null
          price?: number
          price_type?: string
          status?: string
          title: string
          updated_at?: string | null
          user_id: string
          views_count?: number | null
        }
        Update: {
          category?: string
          condition?: string | null
          contact_info?: string | null
          contact_method?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          photos?: string[] | null
          price?: number
          price_type?: string
          status?: string
          title?: string
          updated_at?: string | null
          user_id?: string
          views_count?: number | null
        }
        Relationships: []
      }
      newsletter_audience_members: {
        Row: {
          audience_id: string
          created_at: string
          email: string
          first_name: string | null
          full_name: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          audience_id: string
          created_at?: string
          email: string
          first_name?: string | null
          full_name?: string | null
          id?: string
        }
        Update: {
          audience_id?: string
          created_at?: string
          email?: string
          first_name?: string | null
          full_name?: string | null
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "newsletter_audience_members_audience_id_fkey"
            columns: ["audience_id"]
            isOneToOne: false
            referencedRelation: "newsletter_audiences"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_audiences: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          filter_source: string | null
          id: string
          member_count: number
          name: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          filter_source?: string | null
          id?: string
          member_count?: number
          name: string
          type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          filter_source?: string | null
          id?: string
          member_count?: number
          name?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      newsletter_campaigns: {
        Row: {
          ab_enabled: boolean | null
          ab_variant_a_clicks: number | null
          ab_variant_a_opens: number | null
          ab_variant_a_sent: number | null
          ab_variant_a_template: string | null
          ab_variant_b_clicks: number | null
          ab_variant_b_opens: number | null
          ab_variant_b_sent: number | null
          ab_variant_b_template: string | null
          audience_id: string | null
          click_count: number | null
          content: string
          created_at: string
          failed_count: number | null
          html_content: string | null
          id: string
          open_count: number | null
          recipients_count: number | null
          scheduled_at: string | null
          sender_name: string | null
          sent_at: string | null
          sent_by: string | null
          status: string
          subject: string
          successful_count: number | null
          template: string | null
          unique_clicks: number | null
          unique_opens: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ab_enabled?: boolean | null
          ab_variant_a_clicks?: number | null
          ab_variant_a_opens?: number | null
          ab_variant_a_sent?: number | null
          ab_variant_a_template?: string | null
          ab_variant_b_clicks?: number | null
          ab_variant_b_opens?: number | null
          ab_variant_b_sent?: number | null
          ab_variant_b_template?: string | null
          audience_id?: string | null
          click_count?: number | null
          content: string
          created_at?: string
          failed_count?: number | null
          html_content?: string | null
          id?: string
          open_count?: number | null
          recipients_count?: number | null
          scheduled_at?: string | null
          sender_name?: string | null
          sent_at?: string | null
          sent_by?: string | null
          status?: string
          subject: string
          successful_count?: number | null
          template?: string | null
          unique_clicks?: number | null
          unique_opens?: number | null
          updated_at?: string
        }
        Update: {
          ab_enabled?: boolean | null
          ab_variant_a_clicks?: number | null
          ab_variant_a_opens?: number | null
          ab_variant_a_sent?: number | null
          ab_variant_a_template?: string | null
          ab_variant_b_clicks?: number | null
          ab_variant_b_opens?: number | null
          ab_variant_b_sent?: number | null
          ab_variant_b_template?: string | null
          audience_id?: string | null
          click_count?: number | null
          content?: string
          created_at?: string
          failed_count?: number | null
          html_content?: string | null
          id?: string
          open_count?: number | null
          recipients_count?: number | null
          scheduled_at?: string | null
          sender_name?: string | null
          sent_at?: string | null
          sent_by?: string | null
          status?: string
          subject?: string
          successful_count?: number | null
          template?: string | null
          unique_clicks?: number | null
          unique_opens?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      newsletter_send_log: {
        Row: {
          audience_id: string | null
          audience_label: string | null
          audience_mode: string | null
          campaign_id: string | null
          created_at: string
          errors: NonNullable<Json>
          failed_count: number
          id: string
          meta: NonNullable<Json>
          recipients_count: number
          sender_name: string | null
          sent_by: string | null
          status: string
          success_count: number
        }
        ComputedFields: never
        Insert: {
          audience_id?: string | null
          audience_label?: string | null
          audience_mode?: string | null
          campaign_id?: string | null
          created_at?: string
          errors?: NonNullable<Json>
          failed_count?: number
          id?: string
          meta?: NonNullable<Json>
          recipients_count?: number
          sender_name?: string | null
          sent_by?: string | null
          status?: string
          success_count?: number
        }
        Update: {
          audience_id?: string | null
          audience_label?: string | null
          audience_mode?: string | null
          campaign_id?: string | null
          created_at?: string
          errors?: NonNullable<Json>
          failed_count?: number
          id?: string
          meta?: NonNullable<Json>
          recipients_count?: number
          sender_name?: string | null
          sent_by?: string | null
          status?: string
          success_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "newsletter_send_log_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "newsletter_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_subscribers: {
        Row: {
          email: string
          faculty: string | null
          first_name: string | null
          hall: string | null
          id: string
          is_active: boolean
          level: string | null
          source: string | null
          subscribed_at: string
        }
        ComputedFields: never
        Insert: {
          email: string
          faculty?: string | null
          first_name?: string | null
          hall?: string | null
          id?: string
          is_active?: boolean
          level?: string | null
          source?: string | null
          subscribed_at?: string
        }
        Update: {
          email?: string
          faculty?: string | null
          first_name?: string | null
          hall?: string | null
          id?: string
          is_active?: boolean
          level?: string | null
          source?: string | null
          subscribed_at?: string
        }
        Relationships: []
      }
      newsletter_template_versions: {
        Row: {
          created_at: string
          description: string | null
          edit_note: string | null
          edited_by: string | null
          html_shell: string
          id: string
          is_active: boolean
          name: string
          template_id: string
          thumbnail_color: string | null
          version_number: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          edit_note?: string | null
          edited_by?: string | null
          html_shell: string
          id?: string
          is_active?: boolean
          name: string
          template_id: string
          thumbnail_color?: string | null
          version_number: number
        }
        Update: {
          created_at?: string
          description?: string | null
          edit_note?: string | null
          edited_by?: string | null
          html_shell?: string
          id?: string
          is_active?: boolean
          name?: string
          template_id?: string
          thumbnail_color?: string | null
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "newsletter_template_versions_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "newsletter_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_templates: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          html_shell: string
          id: string
          is_active: boolean
          name: string
          thumbnail_color: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          html_shell: string
          id?: string
          is_active?: boolean
          name: string
          thumbnail_color?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          html_shell?: string
          id?: string
          is_active?: boolean
          name?: string
          thumbnail_color?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      past_questions: {
        Row: {
          ai_solution: string | null
          course_code: string
          course_title: string
          created_at: string
          faculty: string
          id: string
          is_approved: boolean
          question_text: string
          semester: string
          submitted_by: string | null
          updated_at: string
          year: string
        }
        ComputedFields: never
        Insert: {
          ai_solution?: string | null
          course_code: string
          course_title?: string
          created_at?: string
          faculty?: string
          id?: string
          is_approved?: boolean
          question_text: string
          semester?: string
          submitted_by?: string | null
          updated_at?: string
          year?: string
        }
        Update: {
          ai_solution?: string | null
          course_code?: string
          course_title?: string
          created_at?: string
          faculty?: string
          id?: string
          is_approved?: boolean
          question_text?: string
          semester?: string
          submitted_by?: string | null
          updated_at?: string
          year?: string
        }
        Relationships: []
      }
      poll_options: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          label: string
          poll_id: string
          sort_order: number | null
          vote_count: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          label: string
          poll_id: string
          sort_order?: number | null
          vote_count?: number | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          label?: string
          poll_id?: string
          sort_order?: number | null
          vote_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "poll_options_poll_id_fkey"
            columns: ["poll_id"]
            isOneToOne: false
            referencedRelation: "polls"
            referencedColumns: ["id"]
          },
        ]
      }
      poll_votes: {
        Row: {
          created_at: string | null
          id: string
          option_id: string
          poll_id: string
          rank: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          option_id: string
          poll_id: string
          rank?: number | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          option_id?: string
          poll_id?: string
          rank?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "poll_votes_option_id_fkey"
            columns: ["option_id"]
            isOneToOne: false
            referencedRelation: "poll_options"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "poll_votes_poll_id_fkey"
            columns: ["poll_id"]
            isOneToOne: false
            referencedRelation: "polls"
            referencedColumns: ["id"]
          },
        ]
      }
      polls: {
        Row: {
          allow_comments: boolean | null
          created_at: string | null
          created_by: string
          description: string | null
          ends_at: string | null
          id: string
          is_anonymous: boolean | null
          max_choices: number | null
          poll_type: string
          show_results_before_close: boolean | null
          starts_at: string | null
          status: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          allow_comments?: boolean | null
          created_at?: string | null
          created_by: string
          description?: string | null
          ends_at?: string | null
          id?: string
          is_anonymous?: boolean | null
          max_choices?: number | null
          poll_type?: string
          show_results_before_close?: boolean | null
          starts_at?: string | null
          status?: string
          title: string
          updated_at?: string | null
        }
        Update: {
          allow_comments?: boolean | null
          created_at?: string | null
          created_by?: string
          description?: string | null
          ends_at?: string | null
          id?: string
          is_anonymous?: boolean | null
          max_choices?: number | null
          poll_type?: string
          show_results_before_close?: boolean | null
          starts_at?: string | null
          status?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          clubs: string[] | null
          created_at: string | null
          department: string | null
          email: string | null
          email_notifications: Json | null
          faculty: string | null
          full_name: string | null
          hall_of_residence: string | null
          id: string
          level: string | null
          socials: Json | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          clubs?: string[] | null
          created_at?: string | null
          department?: string | null
          email?: string | null
          email_notifications?: Json | null
          faculty?: string | null
          full_name?: string | null
          hall_of_residence?: string | null
          id: string
          level?: string | null
          socials?: Json | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          clubs?: string[] | null
          created_at?: string | null
          department?: string | null
          email?: string | null
          email_notifications?: Json | null
          faculty?: string | null
          full_name?: string | null
          hall_of_residence?: string | null
          id?: string
          level?: string | null
          socials?: Json | null
          updated_at?: string | null
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      quicklinks: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          description: string
          icon: string | null
          id: string
          is_featured: boolean
          is_published: boolean
          sort_order: number
          title: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string
          icon?: string | null
          id?: string
          is_featured?: boolean
          is_published?: boolean
          sort_order?: number
          title: string
          updated_at?: string
          url: string
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string
          icon?: string | null
          id?: string
          is_featured?: boolean
          is_published?: boolean
          sort_order?: number
          title?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      quiz_attempts: {
        Row: {
          accuracy: number
          created_at: string
          id: string
          quizlet_id: string
          score: number
          time_taken_seconds: number
          total_questions: number
          user_display_name: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          accuracy?: number
          created_at?: string
          id?: string
          quizlet_id: string
          score?: number
          time_taken_seconds?: number
          total_questions?: number
          user_display_name?: string | null
          user_id?: string | null
        }
        Update: {
          accuracy?: number
          created_at?: string
          id?: string
          quizlet_id?: string
          score?: number
          time_taken_seconds?: number
          total_questions?: number
          user_display_name?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      quizlet_attempts: {
        Row: {
          answers: NonNullable<Json>
          completed_at: string
          id: string
          quizlet_id: string
          score: number
          time_seconds: number
          total: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          completed_at?: string
          id?: string
          quizlet_id: string
          score?: number
          time_seconds?: number
          total?: number
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          completed_at?: string
          id?: string
          quizlet_id?: string
          score?: number
          time_seconds?: number
          total?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quizlet_attempts_quizlet_id_fkey"
            columns: ["quizlet_id"]
            isOneToOne: false
            referencedRelation: "quizlets"
            referencedColumns: ["id"]
          },
        ]
      }
      quizlets: {
        Row: {
          attempt_count: number
          created_at: string
          created_by: string | null
          description: string | null
          difficulty: string
          id: string
          is_published: boolean
          question_count: number
          questions: NonNullable<Json>
          rigidity: string
          time_limit_minutes: number | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          difficulty?: string
          id?: string
          is_published?: boolean
          question_count?: number
          questions?: NonNullable<Json>
          rigidity?: string
          time_limit_minutes?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          attempt_count?: number
          created_at?: string
          created_by?: string | null
          description?: string | null
          difficulty?: string
          id?: string
          is_published?: boolean
          question_count?: number
          questions?: NonNullable<Json>
          rigidity?: string
          time_limit_minutes?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      resources: {
        Row: {
          category: string
          course_code: string | null
          created_at: string | null
          department: string | null
          description: string | null
          download_count: number | null
          external_url: string | null
          faculty: string | null
          file_url: string | null
          id: string
          is_folder: boolean | null
          is_public: boolean | null
          level: string | null
          parent_id: string | null
          tags: string[] | null
          title: string
          updated_at: string | null
          uploaded_by: string | null
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          category: string
          course_code?: string | null
          created_at?: string | null
          department?: string | null
          description?: string | null
          download_count?: number | null
          external_url?: string | null
          faculty?: string | null
          file_url?: string | null
          id?: string
          is_folder?: boolean | null
          is_public?: boolean | null
          level?: string | null
          parent_id?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
          uploaded_by?: string | null
          view_count?: number | null
        }
        Update: {
          category?: string
          course_code?: string | null
          created_at?: string | null
          department?: string | null
          description?: string | null
          download_count?: number | null
          external_url?: string | null
          faculty?: string | null
          file_url?: string | null
          id?: string
          is_folder?: boolean | null
          is_public?: boolean | null
          level?: string | null
          parent_id?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          uploaded_by?: string | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "resources_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["id"]
          },
        ]
      }
      scholarships: {
        Row: {
          amount: string
          application_url: string | null
          category: string
          created_at: string | null
          created_by: string | null
          deadline: string
          description: string | null
          eligibility: string[] | null
          id: string
          is_active: boolean | null
          provider: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount: string
          application_url?: string | null
          category: string
          created_at?: string | null
          created_by?: string | null
          deadline: string
          description?: string | null
          eligibility?: string[] | null
          id?: string
          is_active?: boolean | null
          provider: string
          title: string
          updated_at?: string | null
        }
        Update: {
          amount?: string
          application_url?: string | null
          category?: string
          created_at?: string | null
          created_by?: string | null
          deadline?: string
          description?: string | null
          eligibility?: string[] | null
          id?: string
          is_active?: boolean | null
          provider?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      site_seo_settings: {
        Row: {
          id: boolean
          page_overrides: NonNullable<Json>
          site_description: string
          site_name: string
          social_links: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          page_overrides?: NonNullable<Json>
          site_description?: string
          site_name?: string
          social_links?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          id?: boolean
          page_overrides?: NonNullable<Json>
          site_description?: string
          site_name?: string
          social_links?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      study_sessions: {
        Row: {
          created_at: string
          id: string
          is_shared: boolean
          material_preview: string | null
          mode: string
          response: string
          share_token: string | null
          shared_at: string | null
          topic: string | null
          user_id: string
          view_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_shared?: boolean
          material_preview?: string | null
          mode?: string
          response: string
          share_token?: string | null
          shared_at?: string | null
          topic?: string | null
          user_id: string
          view_count?: number
        }
        Update: {
          created_at?: string
          id?: string
          is_shared?: boolean
          material_preview?: string | null
          mode?: string
          response?: string
          share_token?: string | null
          shared_at?: string | null
          topic?: string | null
          user_id?: string
          view_count?: number
        }
        Relationships: []
      }
      timetable_entries: {
        Row: {
          color: string | null
          course_code: string | null
          course_name: string
          created_at: string | null
          day_of_week: number
          end_time: string
          id: string
          lecturer: string | null
          location: string | null
          start_time: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          course_code?: string | null
          course_name: string
          created_at?: string | null
          day_of_week: number
          end_time: string
          id?: string
          lecturer?: string | null
          location?: string | null
          start_time: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          color?: string | null
          course_code?: string | null
          course_name?: string
          created_at?: string | null
          day_of_week?: number
          end_time?: string
          id?: string
          lecturer?: string | null
          location?: string | null
          start_time?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      tutor_applications: {
        Row: {
          bio: string
          created_at: string | null
          expertise: string[]
          id: string
          name: string
          portfolio_url: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bio: string
          created_at?: string | null
          expertise: string[]
          id?: string
          name: string
          portfolio_url?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
          user_id: string
        }
        Update: {
          bio?: string
          created_at?: string | null
          expertise?: string[]
          id?: string
          name?: string
          portfolio_url?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
          user_id?: string
        }
        Relationships: []
      }
      tutorial_bookmarks: {
        Row: {
          created_at: string | null
          id: string
          tutorial_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          tutorial_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          tutorial_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tutorial_bookmarks_tutorial_id_fkey"
            columns: ["tutorial_id"]
            isOneToOne: false
            referencedRelation: "tutorials"
            referencedColumns: ["id"]
          },
        ]
      }
      tutorial_enrollments: {
        Row: {
          completed_at: string | null
          enrolled_at: string | null
          id: string
          tutorial_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          enrolled_at?: string | null
          id?: string
          tutorial_id: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          enrolled_at?: string | null
          id?: string
          tutorial_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tutorial_enrollments_tutorial_id_fkey"
            columns: ["tutorial_id"]
            isOneToOne: false
            referencedRelation: "tutorials"
            referencedColumns: ["id"]
          },
        ]
      }
      tutorial_modules: {
        Row: {
          content: string | null
          created_at: string | null
          duration: string | null
          id: string
          is_locked: boolean | null
          sort_order: number | null
          title: string
          tutorial_id: string
          type: Database["public"]["Enums"]["tutorial_format"]
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string | null
          duration?: string | null
          id?: string
          is_locked?: boolean | null
          sort_order?: number | null
          title: string
          tutorial_id: string
          type?: Database["public"]["Enums"]["tutorial_format"]
          updated_at?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string | null
          duration?: string | null
          id?: string
          is_locked?: boolean | null
          sort_order?: number | null
          title?: string
          tutorial_id?: string
          type?: Database["public"]["Enums"]["tutorial_format"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tutorial_modules_tutorial_id_fkey"
            columns: ["tutorial_id"]
            isOneToOne: false
            referencedRelation: "tutorials"
            referencedColumns: ["id"]
          },
        ]
      }
      tutorial_notes: {
        Row: {
          content: string
          created_at: string
          id: string
          module_id: string
          tutorial_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          id?: string
          module_id: string
          tutorial_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          module_id?: string
          tutorial_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tutorial_progress: {
        Row: {
          completed_at: string | null
          id: string
          module_id: string
          tutorial_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          id?: string
          module_id: string
          tutorial_id: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          id?: string
          module_id?: string
          tutorial_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tutorial_progress_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "tutorial_modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tutorial_progress_tutorial_id_fkey"
            columns: ["tutorial_id"]
            isOneToOne: false
            referencedRelation: "tutorials"
            referencedColumns: ["id"]
          },
        ]
      }
      tutorial_reviews: {
        Row: {
          comment: string | null
          created_at: string | null
          id: string
          rating: number
          tutorial_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string | null
          id?: string
          rating: number
          tutorial_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string | null
          id?: string
          rating?: number
          tutorial_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tutorial_reviews_tutorial_id_fkey"
            columns: ["tutorial_id"]
            isOneToOne: false
            referencedRelation: "tutorials"
            referencedColumns: ["id"]
          },
        ]
      }
      tutorials: {
        Row: {
          cover_image: string | null
          created_at: string | null
          description: string | null
          format: Database["public"]["Enums"]["tutorial_format"]
          id: string
          is_approved: boolean | null
          is_published: boolean | null
          level: Database["public"]["Enums"]["tutorial_level"]
          rating: number | null
          ratings_count: number | null
          students_count: number | null
          tags: string[] | null
          title: string
          tutor_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          cover_image?: string | null
          created_at?: string | null
          description?: string | null
          format?: Database["public"]["Enums"]["tutorial_format"]
          id?: string
          is_approved?: boolean | null
          is_published?: boolean | null
          level?: Database["public"]["Enums"]["tutorial_level"]
          rating?: number | null
          ratings_count?: number | null
          students_count?: number | null
          tags?: string[] | null
          title: string
          tutor_id: string
          updated_at?: string | null
        }
        Update: {
          cover_image?: string | null
          created_at?: string | null
          description?: string | null
          format?: Database["public"]["Enums"]["tutorial_format"]
          id?: string
          is_approved?: boolean | null
          is_published?: boolean | null
          level?: Database["public"]["Enums"]["tutorial_level"]
          rating?: number | null
          ratings_count?: number | null
          students_count?: number | null
          tags?: string[] | null
          title?: string
          tutor_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tutorials_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "public_tutors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tutorials_tutor_id_fkey"
            columns: ["tutor_id"]
            isOneToOne: false
            referencedRelation: "tutors"
            referencedColumns: ["id"]
          },
        ]
      }
      tutors: {
        Row: {
          avatar: string | null
          bio: string | null
          courses_count: number | null
          created_at: string | null
          id: string
          is_verified: boolean | null
          name: string
          rating: number | null
          students_count: number | null
          tier: Database["public"]["Enums"]["tutor_tier"]
          updated_at: string | null
          user_id: string | null
          verification_requested_at: string | null
        }
        ComputedFields: never
        Insert: {
          avatar?: string | null
          bio?: string | null
          courses_count?: number | null
          created_at?: string | null
          id?: string
          is_verified?: boolean | null
          name: string
          rating?: number | null
          students_count?: number | null
          tier?: Database["public"]["Enums"]["tutor_tier"]
          updated_at?: string | null
          user_id?: string | null
          verification_requested_at?: string | null
        }
        Update: {
          avatar?: string | null
          bio?: string | null
          courses_count?: number | null
          created_at?: string | null
          id?: string
          is_verified?: boolean | null
          name?: string
          rating?: number | null
          students_count?: number | null
          tier?: Database["public"]["Enums"]["tutor_tier"]
          updated_at?: string | null
          user_id?: string | null
          verification_requested_at?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_streaks: {
        Row: {
          created_at: string
          current_streak: number
          id: string
          last_activity_date: string | null
          longest_streak: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_streak?: number
          id?: string
          last_activity_date?: string | null
          longest_streak?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_streak?: number
          id?: string
          last_activity_date?: string | null
          longest_streak?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      public_profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          clubs: string[] | null
          created_at: string | null
          department: string | null
          faculty: string | null
          full_name: string | null
          hall_of_residence: string | null
          id: string | null
          level: string | null
          socials: Json | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          clubs?: string[] | null
          created_at?: string | null
          department?: string | null
          faculty?: string | null
          full_name?: string | null
          hall_of_residence?: string | null
          id?: string | null
          level?: string | null
          socials?: Json | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          clubs?: string[] | null
          created_at?: string | null
          department?: string | null
          faculty?: string | null
          full_name?: string | null
          hall_of_residence?: string | null
          id?: string | null
          level?: string | null
          socials?: Json | null
        }
        Relationships: []
      }
      public_tutorial_reviews: {
        Row: {
          comment: string | null
          created_at: string | null
          id: string | null
          rating: number | null
          tutorial_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "tutorial_reviews_tutorial_id_fkey"
            columns: ["tutorial_id"]
            isOneToOne: false
            referencedRelation: "tutorials"
            referencedColumns: ["id"]
          },
        ]
      }
      public_tutors: {
        Row: {
          avatar: string | null
          bio: string | null
          courses_count: number | null
          id: string | null
          is_verified: boolean | null
          name: string | null
          rating: number | null
          students_count: number | null
          tier: Database["public"]["Enums"]["tutor_tier"] | null
        }
        ComputedFields: never
        Insert: {
          avatar?: string | null
          bio?: string | null
          courses_count?: number | null
          id?: string | null
          is_verified?: boolean | null
          name?: string | null
          rating?: number | null
          students_count?: number | null
          tier?: Database["public"]["Enums"]["tutor_tier"] | null
        }
        Update: {
          avatar?: string | null
          bio?: string | null
          courses_count?: number | null
          id?: string | null
          is_verified?: boolean | null
          name?: string | null
          rating?: number | null
          students_count?: number | null
          tier?: Database["public"]["Enums"]["tutor_tier"] | null
        }
        Relationships: []
      }
    }
    Functions: {
      bump_shared_session_view: { Args: { _token: string }; Returns: undefined }
      get_admin_quizlet_attempt_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          attempts_30d: number
          attempts_7d: number
          average_accuracy: number
          is_published: boolean
          latest_attempt_at: string
          quizlet_id: string
          title: string
          total_attempts: number
        }[]
      }
      get_event_going_count: { Args: { p_event_id: string }; Returns: number }
      get_public_confession_reaction_counts: {
        Args: { p_confession_ids: string[] }
        Returns: {
          confession_id: string
          reacted_by_user: boolean
          reaction_count: number
          reaction_type: string
        }[]
      }
      get_public_gazette_reaction_counts: {
        Args: { p_article_id: string }
        Returns: {
          reaction_count: number
          reaction_type: string
        }[]
      }
      get_public_ink_like_count: {
        Args: { p_piece_id: string }
        Returns: number
      }
      get_public_ink_reaction_counts: {
        Args: { p_piece_id: string }
        Returns: {
          reacted_by_user: boolean
          reaction: string
          reaction_count: number
        }[]
      }
      get_public_lost_found_items: {
        Args: Record<PropertyKey, never>
        Returns: {
          ai_attributes: Json
          ai_rewritten_description: string
          ai_summary: string
          ai_tags: string[]
          category: string
          contact_hidden: boolean
          contact_info: string
          created_at: string
          description: string
          id: string
          item_type: string
          location: string
          photos: string[]
          status: string
          title: string
          updated_at: string
          user_id: string
        }[]
      }
      get_public_quiz_leaderboard: {
        Args: { p_limit?: number; p_quizlet_id: string }
        Returns: {
          accuracy: number
          created_at: string
          id: string
          score: number
          time_taken_seconds: number
          total_questions: number
          user_display_name: string
        }[]
      }
      get_user_role: { Args: { _user_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_campaign_clicks: {
        Args: { campaign_uuid: string; is_unique: boolean }
        Returns: undefined
      }
      increment_campaign_opens: {
        Args: { campaign_uuid: string; is_unique: boolean }
        Returns: undefined
      }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      is_gazette_editor: { Args: { _user_id: string }; Returns: boolean }
      is_moderator_or_admin: { Args: { _user_id: string }; Returns: boolean }
      sync_profile_emails: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      tutor_tier: "Official" | "Verified" | "Community"
      tutorial_format: "Video" | "Audio" | "Text" | "Essay"
      tutorial_level: "Beginner" | "Intermediate" | "Advanced"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      tutor_tier: ["Official", "Verified", "Community"],
      tutorial_format: ["Video", "Audio", "Text", "Essay"],
      tutorial_level: ["Beginner", "Intermediate", "Advanced"],
    },
  },
} as const
