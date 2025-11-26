document.addEventListener("DOMContentLoaded", async () => {

    const mindarContainer = document.querySelector(".mindar-container");
  
    const mindarThree = new window.MINDAR.IMAGE.MindARThree({
      container: mindarContainer,      // ← 这里必须改
      imageTargetSrc: "targets.mind",
    });
  
    const {renderer, scene, camera} = mindarThree;
  
    const anchor = mindarThree.addAnchor(0);
  
    const video = document.createElement("video");
    video.src = "video.mp4";
    video.crossOrigin = "anonymous";
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
  
    const texture = new THREE.VideoTexture(video);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
  
    const geometry = new THREE.PlaneGeometry(1, 1);
    const material = new THREE.MeshBasicMaterial({ map: texture });
    const plane = new THREE.Mesh(geometry, material);
  
    anchor.group.add(plane);
  
    anchor.onTargetFound = () => video.play();
    anchor.onTargetLost = () => video.pause();
  
    await mindarThree.start();
  
    renderer.setAnimationLoop(() => {
      renderer.render(scene, camera);
    });
  });
  
    const {renderer, scene, camera} = mindarThree;
  
    // 连接识别图
    const anchor = mindarThree.addAnchor(0);
  
    // 1. 创建 HTML Video element
    const video = document.createElement("video");
    video.src = "video.mp4";
    video.crossOrigin = "anonymous";
    video.loop = true;
    video.muted = true;    // iPhone 必须 mute 才能自动播放
    video.playsInline = true;
  
    // 2. 创建视频纹理
    const texture = new THREE.VideoTexture(video);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
  
    // 3. 构建平面并贴上纹理（1 x 1 大小可自己调）
    const geometry = new THREE.PlaneGeometry(1, 1);
    const material = new THREE.MeshBasicMaterial({ map: texture });
    const plane = new THREE.Mesh(geometry, material);
  
    // 放进 anchor
    anchor.group.add(plane);
  
    // 4. 当识别成功后自动播放视频
    anchor.onTargetFound = () => {
      video.play();
    };
  
    anchor.onTargetLost = () => {
      video.pause();
    };
  
    await mindarThree.start();
  
    renderer.setAnimationLoop(() => {
      renderer.render(scene, camera);
    });
