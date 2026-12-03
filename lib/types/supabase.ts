// Auto-generated equivalent of `supabase gen types typescript`.
// Keep in sync with migrations whenever schema changes.

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type UserRole = 'patient' | 'staff' | 'admin'
export type VisitType = 'clinic' | 'home' | 'online'
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show' | 'rescheduled'
export type PaymentStatus = 'none' | 'pending' | 'paid' | 'refunded'
export type ServiceCategory = 'orthopedic' | 'neuro' | 'pediatric' | 'geriatric' | 'home_visit' | 'online'
export type BlogStatus = 'draft' | 'published'
export type ContentType = 'text' | 'html' | 'image_url' | 'json'
export type NotificationType = 'whatsapp' | 'sms' | 'email'
export type NotificationStatus = 'sent' | 'failed' | 'skipped'
export type Gender = 'male' | 'female' | 'other' | 'prefer_not_to_say'
export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id:         string
          full_name:  string | null
          phone:      string | null
          email:      string | null
          avatar_url: string | null
          role:       UserRole
          is_active:  boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id:         string
          full_name?: string | null
          phone?:     string | null
          email?:     string | null
          avatar_url?: string | null
          role?:      UserRole
          is_active?: boolean
        }
        Update: Partial<Omit<Database['public']['Tables']['profiles']['Insert'], 'id'>>
      }

      staff: {
        Row: {
          id:            string
          display_name:  string
          qualifications: string | null
          specialties:   string[]
          bio_en:        string | null
          bio_te:        string | null
          photo_url:     string | null
          languages:     string[]
          can_do_home:   boolean
          can_do_online: boolean
          order_index:   number
          is_visible:    boolean
          created_at:    string
          updated_at:    string
        }
        Insert: Partial<Omit<Database['public']['Tables']['staff']['Row'], 'created_at' | 'updated_at'>> & { id: string; display_name: string }
        Update: Partial<Omit<Database['public']['Tables']['staff']['Insert'], 'id'>>
      }

      patients: {
        Row: {
          id:            string
          user_id:       string | null
          full_name:     string
          phone:         string
          email:         string | null
          date_of_birth: string | null
          gender:        Gender | null
          address:       string | null
          conditions:    string[]
          created_at:    string
          updated_at:    string
        }
        Insert: {
          id?:           string
          user_id?:      string | null
          full_name:     string
          phone:         string
          email?:        string | null
          date_of_birth?: string | null
          gender?:       Gender | null
          address?:      string | null
          conditions?:   string[]
        }
        Update: Partial<Omit<Database['public']['Tables']['patients']['Insert'], 'id'>>
      }

      bookings: {
        Row: {
          id:                  string
          patient_id:          string
          service_id:          string | null
          staff_id:            string | null
          booking_date:        string
          start_time:          string
          end_time:            string
          visit_type:          VisitType
          status:              BookingStatus
          patient_notes:       string | null
          staff_summary:       string | null
          consent_given:       boolean
          consent_at:          string | null
          is_new_patient:      boolean
          advance_paid:        number | null
          payment_status:      PaymentStatus
          razorpay_order_id:   string | null
          razorpay_payment_id: string | null
          reminder_sent:       boolean
          created_at:          string
          updated_at:          string
        }
        Insert: {
          id?:                 string
          patient_id:          string
          service_id?:         string | null
          staff_id?:           string | null
          booking_date:        string
          start_time:          string
          end_time:            string
          visit_type?:         VisitType
          status?:             BookingStatus
          patient_notes?:      string | null
          consent_given?:      boolean
          consent_at?:         string | null
          is_new_patient?:     boolean
          advance_paid?:       number | null
          payment_status?:     PaymentStatus
          razorpay_order_id?:  string | null
        }
        Update: Partial<Omit<Database['public']['Tables']['bookings']['Insert'], 'id'>>
      }

      visit_notes: {
        Row: {
          id:         string
          booking_id: string
          patient_id: string
          author_id:  string
          content:    string
          created_at: string
          updated_at: string
        }
        Insert: { id?: string; booking_id: string; patient_id: string; author_id: string; content: string }
        Update: { content?: string }
      }

      reports: {
        Row: {
          id:              string
          booking_id:      string | null
          patient_id:      string
          file_path:       string
          file_name:       string
          file_type:       string | null
          file_size_bytes: number | null
          uploaded_by:     string | null
          created_at:      string
        }
        Insert: {
          id?:              string
          booking_id?:      string | null
          patient_id:       string
          file_path:        string
          file_name:        string
          file_type?:       string | null
          file_size_bytes?: number | null
          uploaded_by?:     string | null
        }
        Update: never
      }

      payments: {
        Row: {
          id:                   string
          booking_id:           string
          amount:               number
          currency:             string
          payment_method:       string | null
          status:               'pending' | 'captured' | 'failed' | 'refunded'
          razorpay_order_id:    string | null
          razorpay_payment_id:  string | null
          razorpay_signature:   string | null
          metadata:             Json | null
          created_at:           string
          updated_at:           string
        }
        Insert: {
          id?:                  string
          booking_id:           string
          amount:               number
          currency?:            string
          status?:              'pending' | 'captured' | 'failed' | 'refunded'
          razorpay_order_id?:   string | null
          razorpay_payment_id?: string | null
          razorpay_signature?:  string | null
          metadata?:            Json | null
        }
        Update: Partial<Omit<Database['public']['Tables']['payments']['Insert'], 'id' | 'booking_id'>>
      }

      notification_log: {
        Row: {
          id:         string
          type:       NotificationType
          provider:   string | null
          recipient:  string
          subject:    string | null
          status:     NotificationStatus
          error:      string | null
          metadata:   Json | null
          booking_id: string | null
          created_at: string
        }
        Insert: {
          id?:        string
          type:       NotificationType
          provider?:  string | null
          recipient:  string
          subject?:   string | null
          status:     NotificationStatus
          error?:     string | null
          metadata?:  Json | null
          booking_id?: string | null
        }
        Update: never
      }

      services: {
        Row: {
          id:                 string
          category:           ServiceCategory
          slug:               string
          name_en:            string
          name_te:            string | null
          description_en:     string | null
          description_te:     string | null
          conditions_en:      string[]
          conditions_te:      string[]
          what_to_expect_en:  string | null
          what_to_expect_te:  string | null
          typical_sessions:   number | null
          price_per_session:  number | null
          package_sessions:   number | null
          package_price:      number | null
          is_active:          boolean
          order_index:        number
          icon:               string | null
          created_at:         string
          updated_at:         string
        }
        Insert: { name_en: string; category: ServiceCategory; slug: string } & Partial<Database['public']['Tables']['services']['Row']>
        Update: Partial<Omit<Database['public']['Tables']['services']['Row'], 'id' | 'created_at'>>
      }

      team_members: {
        Row: {
          id:             string
          staff_id:       string | null
          name_en:        string
          name_te:        string | null
          role_en:        string | null
          role_te:        string | null
          qualifications: string | null
          specialties:    string[]
          languages:      string[]
          bio_en:         string | null
          bio_te:         string | null
          photo_url:      string | null
          order_index:    number
          is_visible:     boolean
          created_at:     string
          updated_at:     string
        }
        Insert: { name_en: string } & Partial<Database['public']['Tables']['team_members']['Row']>
        Update: Partial<Omit<Database['public']['Tables']['team_members']['Row'], 'id' | 'created_at'>>
      }

      gallery: {
        Row: {
          id:          string
          caption_en:  string | null
          caption_te:  string | null
          alt_text:    string
          image_url:   string
          category:    string | null
          order_index: number
          is_visible:  boolean
          created_at:  string
        }
        Insert: { image_url: string; alt_text?: string } & Partial<Database['public']['Tables']['gallery']['Row']>
        Update: Partial<Omit<Database['public']['Tables']['gallery']['Row'], 'id' | 'created_at'>>
      }

      faqs: {
        Row: {
          id:           string
          question_en:  string
          question_te:  string | null
          answer_en:    string
          answer_te:    string | null
          topic:        string | null
          order_index:  number
          is_visible:   boolean
          created_at:   string
          updated_at:   string
        }
        Insert: { question_en: string; answer_en: string } & Partial<Database['public']['Tables']['faqs']['Row']>
        Update: Partial<Omit<Database['public']['Tables']['faqs']['Row'], 'id' | 'created_at'>>
      }

      exercise_videos: {
        Row: {
          id:               string
          title_en:         string
          title_te:         string | null
          description_en:   string | null
          description_te:   string | null
          video_url:        string
          thumbnail_url:    string | null
          body_area:        string | null
          conditions:       string[]
          difficulty:       Difficulty
          duration_minutes: number | null
          order_index:      number
          is_visible:       boolean
          created_at:       string
          updated_at:       string
        }
        Insert: { title_en: string; video_url: string } & Partial<Database['public']['Tables']['exercise_videos']['Row']>
        Update: Partial<Omit<Database['public']['Tables']['exercise_videos']['Row'], 'id' | 'created_at'>>
      }

      blog_posts: {
        Row: {
          id:                  string
          slug:                string
          title_en:            string
          title_te:            string | null
          excerpt_en:          string | null
          excerpt_te:          string | null
          content_en:          string | null
          content_te:          string | null
          cover_image_url:     string | null
          author_id:           string | null
          status:              BlogStatus
          published_at:        string | null
          seo_title_en:        string | null
          seo_description_en:  string | null
          seo_title_te:        string | null
          seo_description_te:  string | null
          created_at:          string
          updated_at:          string
        }
        Insert: { title_en: string; slug: string } & Partial<Database['public']['Tables']['blog_posts']['Row']>
        Update: Partial<Omit<Database['public']['Tables']['blog_posts']['Row'], 'id' | 'created_at'>>
      }

      site_content: {
        Row: {
          id:           string
          section:      string
          key:          string
          value_en:     string | null
          value_te:     string | null
          content_type: ContentType
          updated_at:   string
          updated_by:   string | null
        }
        Insert: { section: string; key: string; content_type?: ContentType; value_en?: string | null; value_te?: string | null }
        Update: { value_en?: string | null; value_te?: string | null; content_type?: ContentType; updated_by?: string | null }
      }

      clinic_settings: {
        Row: {
          id:                       number
          clinic_name:              string
          tagline_en:               string | null
          tagline_te:               string | null
          phone:                    string | null
          whatsapp:                 string | null
          email:                    string | null
          address_en:               string | null
          address_te:               string | null
          city:                     string | null
          state:                    string | null
          pin:                      string | null
          google_maps_url:          string | null
          google_place_id:          string | null
          working_hours:            Json
          slot_duration_minutes:    number
          advance_amount:           number | null
          instagram_url:            string | null
          facebook_url:             string | null
          youtube_url:              string | null
          updated_at:               string
          updated_by:               string | null
        }
        Insert: Partial<Database['public']['Tables']['clinic_settings']['Row']>
        Update: Partial<Omit<Database['public']['Tables']['clinic_settings']['Row'], 'id'>>
      }

      blocked_dates: {
        Row: { id: string; date: string; reason: string | null; created_at: string }
        Insert: { id?: string; date: string; reason?: string | null }
        Update: never
      }
    }

    Functions: {
      is_staff:  { Args: Record<string, never>; Returns: boolean }
      is_admin:  { Args: Record<string, never>; Returns: boolean }
      get_user_role: { Args: Record<string, never>; Returns: string }
      get_available_slots: {
        Args: { p_date: string; p_service_id?: string }
        Returns: { slot_start: string; slot_end: string; is_available: boolean }[]
      }
    }

    Enums: Record<string, never>
  }
}

// Convenience row types
export type Profile       = Database['public']['Tables']['profiles']['Row']
export type Patient       = Database['public']['Tables']['patients']['Row']
export type Booking       = Database['public']['Tables']['bookings']['Row']
export type Service       = Database['public']['Tables']['services']['Row']
export type TeamMember    = Database['public']['Tables']['team_members']['Row']
export type FAQ           = Database['public']['Tables']['faqs']['Row']
export type BlogPost      = Database['public']['Tables']['blog_posts']['Row']
export type ExerciseVideo = Database['public']['Tables']['exercise_videos']['Row']
export type GalleryItem   = Database['public']['Tables']['gallery']['Row']
export type VisitNote     = Database['public']['Tables']['visit_notes']['Row']
export type Report        = Database['public']['Tables']['reports']['Row']
export type Payment       = Database['public']['Tables']['payments']['Row']
export type SiteContent   = Database['public']['Tables']['site_content']['Row']
export type ClinicSettings = Database['public']['Tables']['clinic_settings']['Row']
