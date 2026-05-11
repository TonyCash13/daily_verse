package com.dailyverse.app.widget

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.Context
import android.content.Intent
import android.content.SharedPreferences
import android.widget.RemoteViews
import java.text.SimpleDateFormat
import java.util.*

class DailyVerseWidget : AppWidgetProvider() {

    companion object {
        private const val PREFS_NAME = "com.dailyverse.widget"
        private const val KEY_VERSE_TEXT = "current_verse_text"
        private const val KEY_REFERENCE = "current_reference"
        private const val KEY_THEME = "current_theme"

        private val DARK_THEME_COLORS = mapOf(
            "bg_start" to "#0D0D1A",
            "bg_end" to "#1A1A2E",
            "text" to "#E8E8F0",
            "accent" to "#6C63FF",
            "subtext" to "#9A9AB0"
        )
    }

    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray
    ) {
        for (appWidgetId in appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId)
        }
    }

    private fun updateAppWidget(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetId: Int
    ) {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val verseText = prefs.getString(KEY_VERSE_TEXT, "\"Be still, and know that I am God.\"") ?: "\"Be still, and know that I am God.\""
        val reference = prefs.getString(KEY_REFERENCE, "Psalm 46:10") ?: "Psalm 46:10"
        val themeColors = DARK_THEME_COLORS

        val views = RemoteViews(context.packageName, R.layout.widget_daily_verse)

        views.setTextViewText(R.id.widget_verse_text, verseText)
        views.setTextViewText(R.id.widget_reference, "— $reference")
        views.setTextColor(R.id.widget_verse_text, android.graphics.Color.parseColor(themeColors["text"]))
        views.setTextColor(R.id.widget_reference, android.graphics.Color.parseColor(themeColors["accent"]))

        // Background
        views.setInt(R.id.widget_container, "setBackgroundColor",
            android.graphics.Color.parseColor(themeColors["bg_start"]))

        // Open app on tap
        val intent = Intent(context, Class.forName("com.dailyverse.app.MainActivity"))
        val pendingIntent = PendingIntent.getActivity(
            context, 0, intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        views.setOnClickPendingIntent(R.id.widget_container, pendingIntent)

        appWidgetManager.updateAppWidget(appWidgetId, views)
    }

    fun updateWidgetVerse(context: Context, verseText: String, reference: String) {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        prefs.edit()
            .putString(KEY_VERSE_TEXT, verseText)
            .putString(KEY_REFERENCE, reference)
            .apply()

        val appWidgetManager = AppWidgetManager.getInstance(context)
        val widgetIds = appWidgetManager.getAppWidgetIds(
            android.content.ComponentName(context, DailyVerseWidget::class.java)
        )
        onUpdate(context, appWidgetManager, widgetIds)
    }
}
