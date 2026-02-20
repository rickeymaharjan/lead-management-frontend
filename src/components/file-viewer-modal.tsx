"use client"

import { useEffect, useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Download, ZoomIn, ZoomOut, RotateCw } from "lucide-react"
import { toast } from "sonner"
import { DialogDescription } from "@radix-ui/react-dialog"

interface FileViewerModalProps {
  isOpen: boolean
  onClose: () => void
  fileName: string
  fileData: string
  fileType?: "image" | "pdf" | "auto"
}

export default function FileViewerModal({
  isOpen,
  onClose,
  fileName,
  fileData,
  fileType = "auto",
}: FileViewerModalProps) {
  const [zoom, setZoom] = useState(100)
  const [rotation, setRotation] = useState(0)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  // Detect file type from extension
  const detectFileType = (): "image" | "pdf" => {
    if (fileType !== "auto") return fileType
    const extension = fileName.toLowerCase().split(".").pop()
    return extension === "pdf" ? "pdf" : "image"
  }

  const detectedType = detectFileType()

  // Reset zoom and rotation when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setZoom(100)
      setRotation(0)
      setPosition({ x: 0, y: 0 })
      setIsDragging(false)
    }
  }, [isOpen])

  // Ensure data URL has proper prefix
  const getDataUrl = () => {
    if (fileData.startsWith("data:")) {
      return fileData
    }
    // Add appropriate prefix based on file type
    if (detectedType === "pdf") {
      return `data:application/pdf;base64,${fileData}`
    } else {
      // Try to detect image format from extension
      const ext = fileName.toLowerCase().split(".").pop()
      const mimeType =
        ext === "png"
          ? "image/png"
          : ext === "jpg" || ext === "jpeg"
          ? "image/jpeg"
          : "image/png"
      return `data:${mimeType};base64,${fileData}`
    }
  }

  const handleDownload = () => {
    try {
      const link = document.createElement("a")
      link.href = getDataUrl()
      link.download = fileName
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      toast.success("File downloaded successfully!", {
        description: fileName,
        duration: 2000,
      })
    } catch (err) {
      toast.error("Failed to download file")
    }
  }

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 25, 200))
  }

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 25, 50))
  }

  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360)
  }

  const handleReset = () => {
    setZoom(100)
    setRotation(0)
    setPosition({ x: 0, y: 0 })
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (detectedType === "image") {
      setIsDragging(true)
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      })
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && detectedType === "image") {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-7xl  p-0 gap-0 max-h-[90vh]">
        <DialogHeader className="px-6 py-4 border-b">
          <DialogTitle className="truncate">{fileName}</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground mt-1">
            {detectedType === "pdf" ? "PDF Document" : "Image File"}
          </DialogDescription>
        </DialogHeader>

        {/* Toolbar */}
        <div className="px-6 py-3 border-b bg-muted/30 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {detectedType === "image" && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleZoomOut}
                  disabled={zoom <= 50}
                >
                  <ZoomOut className="h-4 w-4 mr-1" />
                  Zoom Out
                </Button>
                <span className="text-sm font-medium px-2">{zoom}%</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleZoomIn}
                  disabled={zoom >= 200}
                >
                  <ZoomIn className="h-4 w-4 mr-1" />
                  Zoom In
                </Button>
                <div className="w-px h-6 bg-border mx-1" />
                <Button variant="outline" size="sm" onClick={handleRotate}>
                  <RotateCw className="h-4 w-4 mr-1" />
                  Rotate
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleReset}
                  disabled={
                    zoom === 100 &&
                    rotation === 0 &&
                    position.x === 0 &&
                    position.y === 0
                  }
                >
                  Reset
                </Button>
              </>
            )}
          </div>
          <Button variant="default" size="sm" onClick={handleDownload}>
            <Download className="h-4 w-4 mr-1" />
            Download
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden bg-muted/20 p-6 min-h-0">
          {detectedType === "pdf" ? (
            <div className="w-full h-full min-h-96">
              <iframe
                src={getDataUrl()}
                className="w-full h-full border-0"
                title={fileName}
              />
            </div>
          ) : (
            <div
              className="w-full h-full overflow-hidden flex items-center justify-center min-h-96 relative"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              style={{
                cursor: isDragging
                  ? "grabbing"
                  : zoom > 100
                  ? "grab"
                  : "default",
              }}
            >
              <div className="relative flex items-center justify-center w-full h-full">
                <img
                  src={getDataUrl()}
                  alt={fileName}
                  draggable={false}
                  className="max-w-full max-h-full w-auto h-auto select-none object-contain"
                  style={{
                    transform: `scale(${
                      zoom / 100
                    }) rotate(${rotation}deg) translate(${position.x}px, ${
                      position.y
                    }px)`,
                    transformOrigin: "center",
                    transition: isDragging ? "none" : "transform 0.2s ease-out",
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
