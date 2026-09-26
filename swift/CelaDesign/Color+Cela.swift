import AppKit
import SwiftUI

extension Color {
  static func cela(light: UInt32, dark: UInt32) -> Color {
    Color(nsColor: NSColor(name: nil) { appearance in
      let rgba = appearance.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua ? dark : light
      return NSColor(
        srgbRed: CGFloat((rgba >> 24) & 0xFF) / 255,
        green: CGFloat((rgba >> 16) & 0xFF) / 255,
        blue: CGFloat((rgba >> 8) & 0xFF) / 255,
        alpha: CGFloat(rgba & 0xFF) / 255
      )
    })
  }
}
