# DSH painting plugin

English | [中文](README.zh.md)

Upload images in a normal DSH chat and request white-spot repair, upscaling, or reference color transfer in natural language. This package is for an existing DSH installation. Keep your own DSH configuration and model API key, and connect a paintingSR service with the `repair_white_spots` route enabled.

## Install or upgrade

1. Keep the `painting-workbench` directory in a permanent location. When upgrading, preserve your service address and persona settings in `cordis.patch.yml`.
2. Set `serviceUrl` in `painting-workbench/cordis.patch.yml` to your service address. With SSH forwarding, keep the default `http://127.0.0.1:17860` and leave the following command running in another terminal. Replace `YOUR_SSH_HOST_ALIAS` with your own SSH connection alias.
3. Stop DSH Web. If the Web profile already links to this directory, replace the plugin files while preserving configuration and restart. For a first installation or a new path, install the bundle from the DSH source root, then restart. Use the same `DSH_HOME` as your normal DSH launch.

```sh
ssh -N -o ExitOnForwardFailure=yes -L 127.0.0.1:17860:127.0.0.1:7860 YOUR_SSH_HOST_ALIAS
```

```sh
pnpm dsh plugin --profile web add 'link:/absolute/path/to/painting-workbench'
pnpm dsh web
```

## Use in chat

- Upload a **1024 × 1024** image and ask to remove white spots. Whole-image repair defaults to Bicubic downsampling to 256, followed by DiT4SR restoration to 1024. A specified region, other dimensions, or an explicit OpenCV request uses OpenCV.
- Ask to preview suspected white spots on the left cheek before repair to inspect a mask first.
- Ask to remove spots and then upscale four times to continue upscaling the repaired result.
- Upload the source and reference in that order, then ask to transfer the second image's colors to the first.

Results and download links return to the same chat. Stay in that chat to continue processing a previous result. If a route is unavailable, check that `pipeline.routes` in the service's `/api/config` includes `repair_white_spots`.

## Local launch

The local launch entry is `workbench/start.sh`; keep the service and persona settings in `cordis.patch.yml`. SSH forwarding connects remote port 7860 to local port 17860.

Whole-image model repair reconstructs the entire image and does not guarantee identical unmasked pixels. Explicitly request OpenCV or preview a region when strict preservation is required.

## Regression verification

Run `node --test tests/*.mjs` with Node.js 24 in the plugin directory. The keyless `white-spots.mjs` workflow snapshot uses a mock MCP service and covers automatic white-spot removal, explicit OpenCV/model routes, output dimensions, and continued upscaling of a repaired result in the same chat. These tests do not perform real image inference.

## DanQing atelier

The desktop atelier uses a full-height canvas on the left and native chat on the right. A 52px header replaces the large title and slogan. Wipe comparison is the default; side-by-side and result-only modes share wheel zoom and drag panning. The floating filmstrip begins with the original, followed by generated versions. Open “Original and reference” for uploads and presets. Chat images from this service appear as compact version cards that select the corresponding canvas result; other attachments retain native galleries. Narrow screens stack the canvas and chat.

Use the filmstrip to switch versions, open the full image, download, or reuse a result as source or reference in the materials panel. Older chats recover source images from recorded tasks. Workspace selections are isolated per session and saved to `DSH_HOME/storages/painting-workbench/studio.json`; task history remains in `tasks.json`.

Quick actions fill a draft for the user to send through the native composer. Image operations are blocked while an upload is pending to prevent reuse of a stale source. Asset roles and selection enter the assembled model context and normal system/message records; tasks continue through the native conversation workflow.

“Enhance colors” uploads a bundled real fruit-and-vegetable photograph to the image service and selects it as the reference. The draft requests ColorFM at `strength=0.35` to gently improve vibrancy and contrast, using the selected result or the original if no result exists. Inference starts only after sending the draft. A preparation failure preserves the existing reference and draft; retry the action. Photo source and CC0 license are recorded in the [asset metadata](assets/color-enhancement.json).

After editing `studio-client.jsx` or `studio.css`, run `node painting-workbench/build-client.mjs` in the workbench directory and reload. The plugin build uses esbuild from the workbench's existing tsx dependency; it requires no separate application.
