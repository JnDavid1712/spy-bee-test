import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Project } from '@/src/types/project';
import { useProjectStore } from '@/src/useProjectStore';

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_KEY || '';

interface MapProps {
    projects: Project[];
}

export const Map = ({ projects }: MapProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<mapboxgl.Map | null>(null);
    const markersRef = useRef<globalThis.Map<string, mapboxgl.Marker>>(new globalThis.Map()); 
    const { selectedProject } = useProjectStore();
    const hasInitializedView = useRef(false);
    const prevProjectIdsRef = useRef<Set<string>>(new Set());

    useEffect(() => {
        if (mapInstance.current || !containerRef.current || !mapboxgl.accessToken) return;

        const markers = markersRef.current;

        try {
            const map = new mapboxgl.Map({
                container: containerRef.current,
                style: 'mapbox://styles/mapbox/standard-satellite',
                center: [0, 0],
                zoom: 2
            });

            map.addControl(new mapboxgl.NavigationControl(), 'top-right');
            mapInstance.current = map;

        } catch (err) {
            console.error('Failed to init map:', err);
        }

        return () => {
            markers.forEach(m => m.remove());
            markers.clear();
            mapInstance.current?.remove();
            mapInstance.current = null;
            hasInitializedView.current = false;
        };
    }, []);

    useEffect(() => {
        const map = mapInstance.current;
        if (!map || !projects) return;

        const syncMarkers = () => {
            const currentProjectIds = new Set(
                projects
                    .filter(p => p.position?.lng && p.position?.lat)
                    .map(p => p._id)
            );

            markersRef.current.forEach((marker, id) => {
                if (!currentProjectIds.has(id)) {
                    marker.remove();
                    markersRef.current.delete(id);
                }
            });

            const bounds = new mapboxgl.LngLatBounds();
            let hasValidCoords = false;

            projects.forEach((proj) => {
                const { lng, lat } = proj.position || {};
                
                if (typeof lng === 'number' && typeof lat === 'number' && !isNaN(lng) && !isNaN(lat)) {
                    hasValidCoords = true;

                    if (!markersRef.current.has(proj._id)) {
                        const marker = new mapboxgl.Marker({ color: '#FAAD14' })
                            .setLngLat([lng, lat])
                            .setPopup(
                                new mapboxgl.Popup({ offset: 25, closeButton: false })
                                    .setHTML(`
                                        <div style="padding: 8px; font-family: sans-serif;">
                                            <h4 style="margin: 0 0 4px 0; color: #333;">${proj.title}</h4>
                                        </div>
                                    `)
                            )
                            .addTo(map);

                        markersRef.current.set(proj._id, marker);
                    }

                    bounds.extend([lng, lat]);
                }
            });

            if (hasValidCoords && !selectedProject && !hasInitializedView.current) {
                map.fitBounds(bounds, {
                    padding: 60,
                    maxZoom: 12,
                    duration: 1200
                });
                hasInitializedView.current = true;
            }

            prevProjectIdsRef.current = currentProjectIds;
        };

        if (map.loaded()) {
            syncMarkers();
        } else {
            map.once('load', syncMarkers);
        }

        return () => {
            map.off('load', syncMarkers);
        };
    }, [projects, selectedProject]);

    useEffect(() => {
        const map = mapInstance.current;
        if (!map || !selectedProject?.position) return;

        const { lng, lat } = selectedProject.position;

        const flyToProject = () => {
            if (typeof lng === 'number' && typeof lat === 'number') {
                markersRef.current.forEach(marker => {
                    const popup = marker.getPopup();
                    if (popup?.isOpen()) popup.remove();
                });

                hasInitializedView.current = true;

                map.flyTo({
                    center: [lng, lat],
                    zoom: 16,
                    essential: true,
                    duration: 2000,
                    curve: 1.5
                });

                    const targetMarker = markersRef.current.get(selectedProject._id);
                    if (targetMarker) {
                        targetMarker.togglePopup();
                    }
            }
        };

        if (map.loaded()) {
            flyToProject();
        } else {
            map.once('load', flyToProject);
        }

    }, [selectedProject]);

    return (
        <div style={{ position: 'relative', width: '100%', height: '50%' }}>
            <div
                ref={containerRef}
                style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '12px',
                    backgroundColor: '#efefef'
                }}
            />
            {!mapboxgl.accessToken && (
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    background: '#fff',
                    padding: '1rem',
                    borderRadius: '8px',
                    border: '1px solid #ddd'
                }}>
                    Missing Mapbox Key
                </div>
            )}
        </div>
    );
};