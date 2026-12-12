from OpenCV.video_searcher import VideoSearcher
import os

os.environ['KMP_DUPLICATE_LIB_OK'] = 'TRUE'


def main():
    config = {
        "model_name": "openai/clip-vit-base-patch32",  # google/vit-base-patch16-224 openai/clip-vit-base-patch32
        "frame_interval": 30,
        "time_threshold": 8.0,
        "max_segment_duration": 10.0,
        "cluster_eps": 8
    }


    segment_video_path = "data/ТЦ/input/rklm_11-favbet_ep_TV_29.12.mp4"
    main_video_path = "data/ТЦ/search/k1-tv.mp4"

    video_searcher = VideoSearcher(config)
    video_searcher.search_video_segment(segment_video_path, main_video_path)

if __name__ == "__main__":
    main()