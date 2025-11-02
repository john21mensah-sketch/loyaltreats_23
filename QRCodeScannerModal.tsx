
import React, { useRef, useEffect, useState } from 'react';

// This component relies on the jsQR library being loaded globally via a script tag in index.html
declare var jsQR: any;

interface QRCodeScannerModalProps {
    isOpen: boolean;
    onClose: () => void;
    onScan: (data: string) => void;
}

export const QRCodeScannerModal: React.FC<QRCodeScannerModalProps> = ({ isOpen, onClose, onScan }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationFrameId = useRef<number | null>(null);
    const [error, setError] = useState<string | null>(null);

    const tick = () => {
        if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');

            canvas.height = video.videoHeight;
            canvas.width = video.videoWidth;
            if (ctx) {
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const code = jsQR(imageData.data, imageData.width, imageData.height, {
                    inversionAttempts: "dontInvert",
                });

                if (code) {
                    onScan(code.data);
                }
            }
        }
        animationFrameId.current = requestAnimationFrame(tick);
    };

    useEffect(() => {
        if (isOpen) {
            setError(null);
            navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
                .then(stream => {
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                        videoRef.current.setAttribute("playsinline", "true"); // required for iOS
                        videoRef.current.play();
                        animationFrameId.current = requestAnimationFrame(tick);
                    }
                })
                .catch(err => {
                    console.error("Error accessing camera: ", err);
                    setError("Could not access camera. Please check permissions and try again.");
                });
        }

        return () => {
            if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
            }
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-85 flex items-center justify-center z-50">
            <div className="bg-slate-900 text-white rounded-lg shadow-2xl p-4 w-full max-w-lg mx-4 relative aspect-square">
                <button onClick={onClose} className="absolute top-3 right-3 text-white bg-black/50 rounded-full p-1 z-20 hover:bg-black/80">&times;</button>
                <div className="absolute inset-4 border-4 border-dashed border-white/50 rounded-lg z-10 pointer-events-none"></div>
                {error ? (
                    <div className="w-full h-full flex items-center justify-center text-center p-4">
                        <p className="text-red-400">{error}</p>
                    </div>
                ) : (
                    <video ref={videoRef} className="absolute top-0 left-0 w-full h-full object-cover rounded-lg"></video>
                )}
                <canvas ref={canvasRef} className="hidden" />
            </div>
        </div>
    );
};