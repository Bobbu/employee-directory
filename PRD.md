# Employee Directory Product Requirements Document (PRD)

## Overview
A NextJS-based global employee directory application that displays employee information in both list and map views, with timezone awareness to facilitate global team coordination.

## Target Users
- HR personnel managing global workforce
- Team leads coordinating across time zones
- Employees looking up colleague information and availability

## User Stories

### Core Features (Implemented)

#### US-001: Employee List View
**As a** user
**I want to** view all employees in a card-based list format
**So that I can** quickly browse through employee information and contact details

**Acceptance Criteria:**
- Display employee cards with photo, name, position, department
- Show contact information (email, phone)
- Display location information (city, state/region, country)
- Show employee start date
- Responsive grid layout (1-3 columns based on screen size)

#### US-002: Interactive World Map View
**As a** user
**I want to** see employee locations on an interactive world map
**So that I can** visualize the global distribution of our workforce

**Acceptance Criteria:**
- Display world map with employee location pins
- Show employee details in popup when clicking pins
- Display employee name on hover tooltip
- Automatically fit map bounds to show all employee locations
- Include employee avatar, name, position, department, and location in popup

#### US-003: View Toggle
**As a** user
**I want to** switch between list and map views
**So that I can** choose the best format for my current needs

**Acceptance Criteria:**
- Toggle buttons in header to switch between "List View" and "Map View"
- Visual indication of currently active view
- Maintain employee data consistency between views

#### US-004: Employee Statistics
**As a** user
**I want to** see summary statistics about our workforce
**So that I can** understand the scale and distribution of employees

**Acceptance Criteria:**
- Display total employee count in footer
- Show number of countries represented
- Update statistics dynamically if employee data changes

### Timezone Features (New)

#### US-005: Timezone-Aware Employee Cards
**As a** user
**I want to** see each employee's current local time and timezone
**So that I can** determine if it's appropriate to contact them now

**Acceptance Criteria:**
- Display employee's current local time on each card
- Show timezone abbreviation (e.g., PST, EST, GMT)
- Update time display in real-time
- Show relative time difference from viewer's timezone (e.g., "+3 hours")
- Clearly indicate if employee is likely in work hours vs. off hours

#### US-006: Timezone-Colored Map Pins
**As a** user
**I want to** see different colored pins on the map based on timezone
**So that I can** quickly identify employees in similar time zones

**Acceptance Criteria:**
- Assign unique colors to different timezone regions
- Use consistent color scheme across the application
- Ensure sufficient color contrast for accessibility
- Group similar timezones with same color (e.g., all UTC-8 zones use same color)

#### US-007: Timezone Legend
**As a** user
**I want to** see a legend explaining the timezone color coding
**So that I can** understand what each pin color represents

**Acceptance Criteria:**
- Display timezone legend on map view
- Show color swatch with corresponding timezone name/abbreviation
- Include UTC offset information
- Position legend in a non-intrusive location
- Make legend toggleable to save screen space

#### US-008: Business Hours Indicator
**As a** user
**I want to** see visual indicators of whether employees are in business hours
**So that I can** prioritize communications appropriately

**Acceptance Criteria:**
- Different visual treatment for employees currently in business hours (9 AM - 6 PM local time)
- Subtle indicator on cards (e.g., green dot for "available", gray dot for "outside hours")
- Consider weekends and assume non-working
- Apply same logic to map pins (different opacity or border treatment)

## Technical Requirements

### Data Model Extensions
- Add `timezone` field to Employee interface
- Include timezone identifier (e.g., "America/Los_Angeles", "Europe/London")
- Support for timezone abbreviations and UTC offsets

### Dependencies
- Date/time library with timezone support (date-fns-tz or moment-timezone)
- Color palette for timezone visualization
- Real-time clock updates
- Leaflet for interactive maps
- Custom SVG icons for timezone-colored pins

### Performance Considerations
- Efficient timezone calculations to avoid blocking UI
- Minimal re-renders when updating time displays
- Consider caching timezone data
- Update times every minute to balance accuracy and performance

## Implementation Details

### Timezone Color Scheme
The application uses a consistent color palette to represent different timezone regions:

- 🔵 **Pacific Time (PST/PDT, UTC-8/-7)** - Blue (#3B82F6)
  - Los Angeles, San Francisco
- 🟣 **Mountain Time (MST/MDT, UTC-7/-6)** - Purple (#8B5CF6)
  - Denver
- 🟢 **Central Time (CST/CDT, UTC-6/-5)** - Green (#10B981)
  - Austin, Chicago, Mexico City
- 🟡 **Eastern Time (EST/EDT, UTC-5/-4)** - Amber (#F59E0B)
  - New York
- 🔴 **Greenwich Mean Time (GMT/BST, UTC+0/+1)** - Red (#EF4444)
  - London
- 🩷 **Central European Time (CET/CEST, UTC+1/+2)** - Pink (#EC4899)
  - Paris, Berlin
- 🟠 **India Standard Time (IST, UTC+5:30)** - Orange (#F97316)
  - Bangalore
- 🔷 **Japan Standard Time (JST, UTC+9)** - Cyan (#06B6D4)
  - Tokyo

### Employee Card Enhancements (Implemented)
Each employee card now displays:
- **Real-time Local Time**: Updates every minute (e.g., "2:45 PM")
- **Timezone Abbreviation**: Shows current timezone (e.g., "PST", "EST", "JST")
- **Time Difference Badge**: Relative to viewer's timezone (e.g., "+3h", "-8h")
- **Timezone Color Indicator**: Colored dot matching map pin color
- **Business Hours Status**: Green dot (available) or gray dot (outside hours)

### Map Pin Features (Implemented)
Custom SVG pins include:
- **Timezone Color**: Pin background matches timezone color scheme
- **Availability Indicator**: Center dot shows green (business hours) or gray (off-hours)
- **Enhanced Tooltips**: Shows "Name - 2:45 PM PST" format
- **Rich Popups**: Include all employee details plus timezone information

### Timezone Legend (Implemented)
Interactive legend component features:
- **Collapsible Design**: Click header to expand/collapse
- **Color Reference**: Shows all timezone colors and abbreviations
- **UTC Offset Info**: Displays offset information for each zone
- **Business Hours Guide**: Explains green/gray availability indicators
- **Non-intrusive Positioning**: Bottom-left corner with proper z-index

### Business Hours Logic
- **Standard Hours**: 9:00 AM - 6:00 PM local time
- **Weekdays Only**: Monday through Friday
- **Real-time Updates**: Status changes automatically based on employee's local time
- **Visual Indicators**: Consistent green/gray system across cards and map pins

## Future Enhancements
- Integration with calendar systems to show actual availability
- Slack/Teams status integration
- Holiday calendars by country/region
- Meeting scheduler with timezone awareness
- Mobile app version
- Search and filter functionality
- Org chart visualization
- Employee profiles with more detailed information
- Integration with AWS backend for real employee data
- Authentication and access controls
- Admin interface for managing employee data