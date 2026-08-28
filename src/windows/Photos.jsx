import { Search, Mail } from "lucide-react";

import { WindowControls } from "#components";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import { gallery, photosLinks } from "#constants";
import useWindowStore from "#store/window.js";

const Photos = () => {
    const { openWindow } = useWindowStore();

    const openPhoto = (photo) => {
        openWindow("imgfile", {
            name: photo.name,
            imageUrl: photo.img,
        });
    };

    return (
        <>
            <div id="window-header">
                <WindowControls target="photos" />
                <Mail className="icon ml-36 mr-auto" />
                <Search className="search-icon" />
            </div>

            <div className="bg-white flex h-full">
                <aside className="sidebar">
                    <h2>Galeria</h2>

                    <ul>
                        {photosLinks.map(({ id, icon, title }) => (
                            <li key={id}>
                                <img src={icon} alt="" aria-hidden="true" />
                                <p>{title}</p>
                            </li>
                        ))}
                    </ul>
                </aside>

                <div className="gallery flex-1">
                    <ul>
                        {gallery.map((photo) => (
                            <li key={photo.id}>
                                <button
                                    type="button"
                                    className="block size-full cursor-pointer"
                                    onClick={() => openPhoto(photo)}
                                    aria-label={`Abrir ${photo.name}`}
                                >
                                    <img
                                        src={photo.img}
                                        alt={photo.name}
                                        loading="lazy"
                                    />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    );
};

const PhotosWindow = WindowWrapper(Photos, "photos");

export default PhotosWindow;
