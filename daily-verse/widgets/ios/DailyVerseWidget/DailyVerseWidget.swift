import WidgetKit
import SwiftUI

struct DailyVerseEntry: TimelineEntry {
    let date: Date
    let verseText: String
    let reference: String
    let category: String
    let theme: String
}

struct DailyVerseProvider: TimelineProvider {
    private let verseKey = "com.dailyverse.currentVerse"
    private let referenceKey = "com.dailyverse.currentReference"
    private let categoryKey = "com.dailyverse.currentCategory"
    private let themeKey = "com.dailyverse.currentTheme"

    func placeholder(in context: Context) -> DailyVerseEntry {
        DailyVerseEntry(
            date: Date(),
            verseText: "\"Be still, and know that I am God.\"",
            reference: "Psalm 46:10",
            category: "Anxiety",
            theme: "dark"
        )
    }

    func getSnapshot(in context: Context, completion: @escaping (DailyVerseEntry) -> Void) {
        let entry = DailyVerseEntry(
            date: Date(),
            verseText: "\"For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.\"",
            reference: "Jeremiah 29:11",
            category: "Hope",
            theme: "dark"
        )
        completion(entry)
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<DailyVerseEntry>) -> Void) {
        let userDefaults = UserDefaults(suiteName: "group.com.dailyverse.widget")
        let verseText = userDefaults?.string(forKey: verseKey) ?? "\"Be still, and know that I am God.\""
        let reference = userDefaults?.string(forKey: referenceKey) ?? "Psalm 46:10"
        let category = userDefaults?.string(forKey: categoryKey) ?? "Anxiety"
        let theme = userDefaults?.string(forKey: themeKey) ?? "dark"

        let entry = DailyVerseEntry(
            date: Date(),
            verseText: verseText,
            reference: reference,
            category: category,
            theme: theme
        )

        // Refresh every 6 hours or when user opens app
        let nextUpdate = Calendar.current.date(byAdding: .hour, value: 6, to: Date())!
        let timeline = Timeline(entries: [entry], policy: .after(nextUpdate))
        completion(timeline)
    }
}

struct DailyVerseWidgetEntryView: View {
    var entry: DailyVerseEntry
    @Environment(\.widgetFamily) var family

    var body: some View {
        let isSmall = family == .systemSmall

        ZStack {
            // Background gradient
            LinearGradient(
                gradient: Gradient(colors: [
                    Color(red: 0.05, green: 0.05, blue: 0.10),
                    Color(red: 0.10, green: 0.10, blue: 0.18)
                ]),
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )

            VStack(alignment: .leading, spacing: isSmall ? 4 : 8) {
                if !isSmall {
                    HStack(spacing: 4) {
                        Text("✦")
                            .font(.system(size: 10))
                            .foregroundColor(Color(red: 0.42, green: 0.39, blue: 1.0))
                        Text("DAILY VERSE")
                            .font(.system(size: 9, weight: .medium, design: .default))
                            .foregroundColor(Color(red: 0.60, green: 0.60, blue: 0.69))
                            .kerning(0.5)
                    }
                }

                Text(entry.verseText)
                    .font(.system(size: isSmall ? 13 : 15, design: .default))
                    .italic()
                    .foregroundColor(Color(red: 0.91, green: 0.91, blue: 0.94))
                    .lineLimit(isSmall ? 4 : 6)
                    .minimumScaleFactor(0.7)

                Text("— \(entry.reference)")
                    .font(.system(size: isSmall ? 10 : 12, weight: .medium))
                    .foregroundColor(Color(red: 0.42, green: 0.39, blue: 1.0))
            }
            .padding(isSmall ? 12 : 16)
        }
    }
}

@main
struct DailyVerseWidget: Widget {
    let kind: String = "com.dailyverse.widget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: DailyVerseProvider()) { entry in
            DailyVerseWidgetEntryView(entry: entry)
        }
        .configurationDisplayName("Daily Verse")
        .description("Stay inspired with a new Bible verse throughout your day.")
        .supportedFamilies([.systemSmall, .systemMedium, .systemLarge])
    }
}
